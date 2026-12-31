const INBOX = 'https://formspree.io/f/xwlbzbow';

export async function post(fields) {
  try {
    const reply = await fetch(INBOX, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(fields) });
    return reply.ok;
  } catch {
    return false;
  }
}

let calls = 0;

const script = address => new Promise((resolve, reject) => {
  const name = `albums${Date.now()}${calls++}`;
  const tag = document.createElement('script');
  const done = () => {
    clearTimeout(timer);
    window[name] = () => {};
    tag.remove();
  };
  const fail = () => {
    done();
    reject(new Error('search failed'));
  };
  const timer = setTimeout(fail, 6000);
  window[name] = data => {
    done();
    resolve(data);
  };
  tag.onerror = fail;
  tag.src = `${address}&callback=${name}`;
  document.head.append(tag);
});

async function fromDeezer(query) {
  const reply = await script(`https://api.deezer.com/search/album?output=jsonp&limit=8&q=${encodeURIComponent(query)}`);
  return (reply.data || []).map(album => ({ art: null, src: album.cover_medium, title: album.title, artist: album.artist.name }));
}

async function fromMusicBrainz(query) {
  const reply = await fetch(`https://musicbrainz.org/ws/2/release-group/?fmt=json&dismax=true&limit=12&query=${encodeURIComponent(query)}`, { headers: { Accept: 'application/json' } });
  if (!reply.ok) return [];
  return ((await reply.json())['release-groups'] || [])
    .filter(group => ['Album', 'EP'].includes(group['primary-type']))
    .map(group => ({
      art: null,
      src: `https://coverartarchive.org/release-group/${group.id}/front-250`,
      title: group.title,
      artist: (group['artist-credit'] || []).map(credit => credit.name + (credit.joinphrase || '')).join('')
    }));
}

export async function findAlbums(query) {
  for (const source of [fromDeezer, fromMusicBrainz]) {
    try {
      const found = await source(query);
      if (found.length) return found.slice(0, 5);
    } catch {
      continue;
    }
  }
  return [];
}
