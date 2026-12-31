const INBOX = 'https://formspree.io/f/xwlbzbow';

export async function post(fields) {
  try {
    const reply = await fetch(INBOX, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(fields) });
    return reply.ok;
  } catch {
    return false;
  }
}

export async function findAlbums(query) {
  const address = `https://musicbrainz.org/ws/2/release-group/?fmt=json&dismax=true&limit=12&query=${encodeURIComponent(query)}`;
  try {
    const reply = await fetch(address, { headers: { Accept: 'application/json' } });
    if (!reply.ok) return [];
    const list = (await reply.json())['release-groups'] || [];
    return list
      .filter(group => ['Album', 'EP'].includes(group['primary-type']))
      .map(group => ({
        art: null,
        src: `https://coverartarchive.org/release-group/${group.id}/front-250`,
        title: group.title,
        artist: (group['artist-credit'] || []).map(credit => credit.name + (credit.joinphrase || '')).join('')
      }))
      .slice(0, 5);
  } catch {
    return [];
  }
}
