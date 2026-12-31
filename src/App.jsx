import { Component } from 'react';
import { ALBUMS, FILMS, FILM_SPRITE, GENRE, POSTERS, SONGS, SPRITE, STAR } from './data.js';
import { FLOOR, HALF, SIZE, WIDTH, clamp, drop, place, step } from './physics.js';
import { findAlbums, post } from './network.js';
import fit from './stage.js';
import Phone from './phone/Phone.jsx';
import Desktop from './desktop/Desktop.jsx';
import desktop from './desktop/values.js';

const offset = (i, size) => ({ x: `${-(i % 8) * size}px`, y: `${-Math.floor(i / 8) * size}px` });

const cover = (entry, size) => entry.art === null
  ? { src: entry.src, sheet: `${size}px`, x: '0px', y: '0px' }
  : { src: SPRITE, sheet: `${size * 8}px`, ...offset(entry.art, size) };

const poster = (i, w) => ({ w: `${w}px`, h: `${w * 1.5}px`, ...(POSTERS[i]
  ? { src: POSTERS[i], sw: `${w}px`, sh: `${w * 1.5}px`, x: '0px', y: '0px' }
  : { src: FILM_SPRITE, sw: `${w * 8}px`, sh: `${w * 3}px`, x: `${-(i % 8) * w}px`, y: `${-Math.floor(i / 8) * w * 1.5}px` }) });

function choose() {
  const groups = {};
  ALBUMS.forEach(album => (groups[GENRE[album[0]]] ||= []).push(album));
  const any = list => list[Math.floor(Math.random() * list.length)];
  const picks = Object.values(groups).map(any);
  const weights = Object.values(groups).map(list => [list, 1 / list.length]);
  let roll = Math.random() * weights.reduce((sum, [, w]) => sum + w, 0);
  const rare = (weights.find(([, w]) => (roll -= w) <= 0) || weights[0])[0];
  const spare = rare.filter(album => !picks.includes(album));
  picks.push(any(spare.length ? spare : ALBUMS.filter(album => !picks.includes(album))));
  return picks.sort(() => Math.random() - 0.5);
}

const TEXT = window.CONTENT || {};

const shade = state => {
  if (state.shot) return '#0B1236';
  if (state.open || state.sending || state.extra === 'argue') return '#F4F1E8';
  if (state.extra === 'music') return '#121212';
  if (state.extra === 'film') return '#14181C';
  return { albums: '#2A2A2A', movies: '#2C3440' }[state.view] || '#0047AB';
};

export default class App extends Component {
  state = { open: false, sending: false, query: '', remote: [], picks: [], song: '', artist: '', sender: '', back: null, mail: '', view: null, closing: false, pick: null, origin: { x: 119, y: 394, from: 1 }, leaving: false, extra: null, shot: '', rant: '', yelled: '', tab: 'albums', stage: fit() };
  falling = choose();
  bodies = drop();
  starts = this.bodies.map(place);
  held = null;
  calm = 0;
  setRoot = el => { this.root = el; };

  resize = () => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if (typing && window.innerWidth === this.width) return;
    this.width = window.innerWidth;
    this.setState({ stage: fit() }, () => {
      this.bodies.forEach(b => {
        b.x = clamp(b.x, HALF, WIDTH - HALF);
        b.y = Math.min(b.y, FLOOR - HALF);
      });
      this.wake();
    });
  };

  componentDidMount() {
    this.width = window.innerWidth;
    window.addEventListener('resize', this.resize);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 2400; i++) step(this.bodies, null, 1 / 240);
    }
    this.wake();
  }

  componentDidUpdate() {
    this.tint();
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.resize);
    clearTimeout(this.searchTimer);
    cancelAnimationFrame(this.frame);
    clearTimeout(this.timer);
    clearTimeout(this.sheetTimer);
  }

  wake() {
    this.calm = 0;
    if (this.frame) return;
    let last = performance.now(), spare = 0;
    const tick = now => {
      spare += Math.min(now - last, 50) / 1000;
      last = now;
      while (spare >= 1 / 240) {
        step(this.bodies, this.held, 1 / 240);
        spare -= 1 / 240;
      }
      this.paint();
      const quiet = !this.held && this.bodies.every(b => Math.hypot(b.vx, b.vy) < 14 && Math.abs(b.w) < 0.15);
      this.calm = quiet ? this.calm + 1 : 0;
      this.frame = this.calm < 90 ? requestAnimationFrame(tick) : null;
    };
    this.frame = requestAnimationFrame(tick);
  }

  paint() {
    if (!this.root) return;
    this.root.querySelectorAll('[data-cover]').forEach((el, i) => { el.style.transform = place(this.bodies[i]); });
  }

  spot(e) {
    const box = this.root.getBoundingClientRect(), scale = box.width / WIDTH;
    return [(e.clientX - box.left) / scale, (e.clientY - box.top) / scale];
  }

  grab(i, e) {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const [x, y] = this.spot(e), b = this.bodies[i];
    this.held = { i, dx: b.x - x, dy: b.y - y, tx: b.x, ty: b.y };
    this.wake();
  }

  go(view) {
    this.held = null;
    clearTimeout(this.timer);
    this.setState({ view, closing: false, expanded: null, pick: null, tab: 'albums' });
  }

  goHome() {
    this.setState({ closing: true });
    this.timer = setTimeout(() => this.setState({ view: null, closing: false }), 440);
  }

  openSheet(name, x, y, from) {
    clearTimeout(this.sheetTimer);
    this.held = null;
    this.setState({ open: name === 'open', sending: name === 'sending', extra: name, shot: '', rant: '', yelled: '', mail: '', artist: '', sender: '', remote: [], origin: { x, y, from }, leaving: false, query: '', song: '', back: null });
  }

  closeSheet() {
    this.setState({ leaving: true });
    this.sheetTimer = setTimeout(() => this.setState({ open: false, sending: false, extra: null, shot: '', leaving: false }), 400);
  }

  openFrom(name, e) {
    const [x, y] = this.spot(e);
    this.openSheet(name, x, y, 0);
  }

  async makeShot() {
    const picks = this.state.picks;
    const load = src => new Promise(resolve => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = `${src}${src.startsWith('http') ? '?share' : ''}`;
    });
    const sheet = await load(SPRITE);
    const covers = await Promise.all(picks.slice(0, 10).map(pick => (pick.art === null && pick.src ? load(pick.src) : null)));
    await Promise.all([document.fonts.load("900 90px 'Schibsted Grotesk'"), document.fonts.load("800 40px Manrope"), document.fonts.load("500 30px Manrope")]).catch(() => {});
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const pen = canvas.getContext('2d');
    const fit = (text, width) => {
      if (pen.measureText(text).width <= width) return text;
      let cut = text;
      while (cut && pen.measureText(`${cut}…`).width > width) cut = cut.slice(0, -1);
      return `${cut}…`;
    };
    pen.fillStyle = '#0B1236';
    pen.fillRect(0, 0, 1080, 1920);
    pen.fillStyle = '#FF4500';
    pen.beginPath();
    STAR.split(' ').forEach(point => {
      const [x, y] = point.split(',').map(Number);
      pen.lineTo(1080 + x * 1.2, y * 1.2);
    });
    pen.fill();
    pen.fillStyle = '#F4F1E8';
    pen.font = "900 92px 'Schibsted Grotesk', sans-serif";
    pen.fillText('ALBUM OF', 60, 140);
    pen.fillText('THE YEAR', 60, 232);
    pen.font = '500 40px Manrope, sans-serif';
    pen.fillText('2026', 64, 296);
    picks.slice(0, 10).forEach((pick, i) => {
      const y = 350 + i * 148;
      pen.fillStyle = '#FF4500';
      pen.font = '800 48px Manrope, sans-serif';
      pen.fillText(String(i + 1), 60, y + 82);
      pen.fillStyle = '#2C3440';
      pen.fillRect(160, y, 132, 132);
      if (pick.art !== null && sheet) pen.drawImage(sheet, (pick.art % 8) * 112, Math.floor(pick.art / 8) * 112, 112, 112, 160, y, 132, 132);
      else if (covers[i]) pen.drawImage(covers[i], 160, y, 132, 132);
      pen.fillStyle = '#F4F1E8';
      pen.font = '800 40px Manrope, sans-serif';
      pen.fillText(fit(pick.title, 690), 326, y + (pick.artist ? 62 : 82));
      pen.font = '500 30px Manrope, sans-serif';
      pen.fillText(fit(pick.artist, 690), 326, y + 106);
    });
    if (picks.length > 10) pen.fillText(`+${picks.length - 10} more`, 160, 1880);
    this.canvas = canvas;
    this.setState({ shot: canvas.toDataURL('image/png') });
  }

  saveShot() {
    const name = 'album-of-the-year-2026.png';
    const download = () => {
      const link = document.createElement('a');
      link.href = this.state.shot;
      link.download = name;
      link.click();
    };
    this.canvas.toBlob(blob => {
      const files = [new File([blob], name, { type: 'image/png' })];
      if (navigator.canShare?.({ files })) {
        navigator.share({ files }).catch(error => { if (error.name !== 'AbortError') download(); });
      } else download();
    });
  }

  random(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  keep(entry) {
    clearTimeout(this.searchTimer);
    this.setState({ picks: [...this.state.picks, entry], query: '', remote: [] });
  }

  search(query) {
    this.setState({ query, remote: [] });
    clearTimeout(this.searchTimer);
    if (query.trim().length < 2) return;
    this.searchTimer = setTimeout(async () => {
      const found = await findAlbums(query);
      if (this.state.query === query) this.setState({ remote: found });
    }, 450);
  }

  async send() {
    const { song, artist, sender, back, mail } = this.state;
    if (!song.trim() || mail === 'sending') return;
    this.setState({ mail: 'sending', back: mail === 'failed' && back ? back : this.random(SONGS) });
    const sent = await post({ subject: 'Song rec', song, artist, name: sender });
    if (this.state.mail !== 'sending') return;
    this.setState(sent ? { mail: 'sent', song: '', artist: '' } : { mail: 'failed' });
  }

  async argue() {
    const { rant, yelled } = this.state;
    if (!rant.trim() || yelled === 'sending') return;
    this.setState({ yelled: 'sending' });
    const sent = await post({ subject: 'Argue with me', message: rant });
    this.setState(sent ? { yelled: 'sent', rant: '' } : { yelled: 'failed' });
  }

  matches() {
    const words = this.state.query.trim().toLowerCase();
    if (!words) return [];
    const same = (a, b) => a.title.toLowerCase() === b.title.toLowerCase() && a.artist.toLowerCase() === b.artist.toLowerCase();
    const mine = ALBUMS.filter(([, artist, title]) => `${title} ${artist}`.toLowerCase().includes(words)).map(([art, artist, title]) => ({ art, artist, title }));
    const others = this.state.remote.filter(entry => !mine.some(own => same(own, entry)));
    return [...mine.slice(0, 3), ...others].filter(entry => !this.state.picks.some(pick => same(pick, entry))).slice(0, 5);
  }

  row(key, rank, accent, featured = 10) {
    const best = rank <= featured;
    return {
      rank,
      rankSize: rank === 1 ? '34px' : rank <= 3 ? '24px' : best ? '19px' : '16px',
      rankColor: best ? accent : '#D5D9DE',
      titleSize: rank === 1 ? '19px' : rank <= 3 ? '16.5px' : '14.5px',
      enter: `down .32s cubic-bezier(.2,.7,.2,1) ${(0.22 + Math.min(rank - 1, 9) * 0.035).toFixed(2)}s backwards`
    };
  }

  values() {
    const { open, sending, query, picks, song, artist, sender, back, mail, yelled, view, closing, pick, origin, leaving, stage } = this.state;
    const { desk, shift } = stage;
    const part = name => leaving ? 'none' : `${name} .32s cubic-bezier(.2,.7,.2,1) .2s backwards`;
    const fromNav = origin.y > 700;
    const k = view === 'movies' ? 'm' : 'a';
    const found = this.matches();
    const add = entry => this.keep(entry);
    const addCustom = () => { if (query.trim()) this.keep({ art: null, src: '', title: query.trim(), artist: '' }); };
    return {
      stage: { w: `${stage.width}px`, h: `${stage.height}px` },
      at: desk
        ? { star: `${310 + shift}px`, a: `${314 + shift}px`, b: `${526 + shift}px`, c: `${738 + shift}px`, d: `${950 + shift}px`, row: `${Math.round(stage.height * 0.4)}px` }
        : { star: `${-55 + shift}px`, a: `${55 + shift}px`, b: `${207 + shift}px`, top1: `${stage.row}px`, top2: `${stage.row + (stage.compact ? 144 : 152)}px`, cover: `${SIZE}px`, sheet: `${SIZE * 8}px` },
      title: desk
        ? { box: `0 0 ${stage.width} 260`, length: stage.width + 48, bottom: `${stage.height - 192}px` }
        : { box: `0 0 ${stage.width} ${stage.height}`, length: stage.width + 34, bottom: stage.height + 6 },
      head: `${Math.min(300, Math.round(stage.height * 0.33))}px`,
      text: { ...TEXT.awards, argue: TEXT.argue },
      thanks: mail !== 'failed',
      hideImage: e => { e.currentTarget.style.visibility = 'hidden'; },
      setRoot: this.setRoot,
      covers: this.falling.map(([i, artist, title], n) => ({ ...offset(i, SIZE), alt: `${title} by ${artist}`, start: this.starts[n], grab: e => this.grab(n, e) })),
      move: e => {
        if (!this.held) return;
        const [x, y] = this.spot(e);
        this.held.tx = clamp(x + this.held.dx, HALF, WIDTH - HALF);
        this.held.ty = clamp(y + this.held.dy, HALF, FLOOR - HALF);
      },
      release: () => { this.held = null; },
      albumsOpen: view === 'albums',
      moviesOpen: view === 'movies',
      accent: view === 'albums' ? '#1DB954' : '#FF4500',
      disc: closing ? `shrink-${k} .32s cubic-bezier(.6,0,.2,1) .08s both` : `grow-${k} .4s cubic-bezier(.6,0,.2,1) backwards`,
      content: closing ? 'vanish .12s ease-out forwards' : 'fade .2s ease-out .22s backwards',
      up: closing ? 'none' : 'up .35s cubic-bezier(.2,.7,.2,1) .22s backwards',
      down: closing ? 'none' : 'down .32s cubic-bezier(.2,.7,.2,1) .22s backwards',
      sheetLeft: `${origin.x - 64}px`,
      sheetTop: `${origin.y - 64}px`,
      sheetDisc: leaving ? `close-${origin.from} .3s cubic-bezier(.6,0,.2,1) .06s both` : `open-${origin.from} .4s cubic-bezier(.6,0,.2,1) backwards`,
      sheetContent: leaving ? 'vanish .12s ease-out forwards' : 'fade .2s ease-out .2s backwards',
      sheetUp: part('up'),
      sheetDown: part(fromNav ? 'up' : 'down'),
      label: closing ? 'label-in .12s ease-in .28s forwards' : 'label-out .14s ease-out backwards',
      goAlbums: () => this.go('albums'),
      goMovies: () => this.go('movies'),
      goHome: () => this.goHome(),
      onAlbums: this.state.tab !== 'songs',
      onSongs: this.state.tab === 'songs',
      albumChip: this.state.tab === 'songs' ? 'transparent' : '#1DB954',
      albumInk: this.state.tab === 'songs' ? '#A7A7A7' : '#FFFFFF',
      songChip: this.state.tab === 'songs' ? '#1DB954' : 'transparent',
      songInk: this.state.tab === 'songs' ? '#FFFFFF' : '#A7A7A7',
      showAlbumList: () => this.setState({ tab: 'albums' }),
      showSongList: () => this.setState({ tab: 'songs' }),
      songRows: view === 'albums' && this.state.tab === 'songs' ? SONGS.map(([title, artist], n) => ({ title, artist, enter: `down .3s ease-out ${(Math.min(n, 9) * 0.03).toFixed(2)}s backwards` })) : [],
      albumRows: view === 'albums' && this.state.tab !== 'songs' ? ALBUMS.map(([i, artist, title], n) => ({ id: i, ...this.row(`a${i}`, n + 1, '#1DB954'), rank: n < 39 ? n + 1 : '', honorable: n === 39, review: TEXT.albumReviews?.[title] || '', art: `${n === 0 ? 104 : n < 3 ? 72 : 56}px`, sheet: `${(n === 0 ? 104 : n < 3 ? 72 : 56) * 8}px`, ...offset(i, n === 0 ? 104 : n < 3 ? 72 : 56), artist, title })) : [],
      filmRows: view === 'movies' ? FILMS.map(([i, title, stars, liked, times, format], n) => ({ ...this.row(`m${i}`, n + 1, '#FF8000', 5), review: TEXT.movieReviews?.[title] || '', title, format, times: `${times}×`, again: times > 1, fill: `${stars * 20}%`, ratingLabel: `${stars} out of 5 stars`, heart: liked ? '#FF8000' : '#667788', ...poster(i, n === 0 ? 88 : n < 3 ? 60 : 46) })) : [],
      pickKind: pick?.kind,
      musicAwards: this.state.extra === 'music',
      filmAwards: this.state.extra === 'films',
      arguing: this.state.extra === 'argue',
      openMusicAwards: e => this.openFrom('music', e),
      openFilmAwards: e => this.openFrom('films', e),
      openArgue: e => this.openFrom('argue', e),
      closeAwards: () => this.closeSheet(),
      closeArgue: () => this.closeSheet(),
      rant: this.state.rant,
      setRant: e => this.setState({ rant: e.target.value, yelled: '' }),
      yell: () => this.argue(),
      yellLabel: { sending: 'SENDING', sent: 'SENT', failed: 'TRY AGAIN' }[yelled] || 'SEND',
      hasPicks: picks.length > 0,
      hasShot: !!this.state.shot,
      shot: this.state.shot,
      makeShot: () => this.makeShot(),
      saveShot: () => this.saveShot(),
      closeShot: () => this.setState({ shot: '' }),
      hasPick: !!pick,
      pickArt: !!pick && pick.art !== undefined,
      pickTitle: pick?.title,
      pickArtist: pick?.artist,
      pickX: pick?.art === undefined ? '0px' : offset(pick.art, 56).x,
      pickY: pick?.art === undefined ? '0px' : offset(pick.art, 56).y,
      randomSong: () => { const [title, artist] = this.random(SONGS); this.setState({ pick: { title, artist, kind: 'Your song rec' } }); },
      randomAlbum: () => { const [art, artist, title] = this.random(ALBUMS); this.setState({ pick: { art, title, artist, kind: 'Your album rec' } }); },
      clearPick: () => this.setState({ pick: null }),
      open,
      openList: () => this.openSheet('open', 119 + shift, stage.row + (stage.compact ? 208 : 216), 1),
      closeList: () => this.closeSheet(),
      query,
      setQuery: e => this.search(e.target.value),
      enter: e => { if (e.key === 'Enter') (found.length ? add(found[0]) : addCustom()); },
      matches: found.map(entry => ({ ...cover(entry, 44), artist: entry.artist, title: entry.title, add: () => add(entry) })),
      custom: !!query.trim() && !found.length,
      addCustom,
      picks: picks.map((p, i) => ({
        ...p,
        ...cover(p, 56),
        hasArt: p.art !== null || !!p.src,
        rank: i + 1,
        up: () => {
          if (!i) return;
          const next = [...picks];
          [next[i - 1], next[i]] = [next[i], next[i - 1]];
          this.setState({ picks: next });
        },
        remove: () => this.setState({ picks: picks.filter((_, n) => n !== i) })
      })),
      sending,
      openSend: () => this.openSheet('sending', 271 + shift, stage.row + (stage.compact ? 208 : 216), 1),
      closeSend: () => this.closeSheet(),
      song,
      setSong: e => this.setState({ song: e.target.value, mail: '' }),
      artist,
      setArtist: e => this.setState({ artist: e.target.value }),
      sender,
      setSender: e => this.setState({ sender: e.target.value }),
      send: () => this.send(),
      sendLabel: { sending: 'SENDING', sent: 'SENT', failed: 'TRY AGAIN' }[mail] || 'SEND',
      back: !!back,
      backSong: back?.[0],
      backArtist: back?.[1]
    };
  }

  tint() {
    const color = shade(this.state);
    if (color === this.color) return;
    this.color = color;
    [document.documentElement, document.body, document.getElementById('root')].forEach(el => { el.style.background = color; });
    const old = document.querySelector('meta[name="theme-color"]');
    const next = old.cloneNode();
    next.content = color;
    old.replaceWith(next);
  }

  render() {
    const { stage } = this.state;
    const View = stage.desk ? Desktop : Phone;
    const v = stage.desk ? desktop(this.values(), this.state) : this.values();
    return (
      <div className="stage" style={{ width: stage.width, height: stage.height, transform: `scale(${stage.scale})` }}>
        <View v={v} />
      </div>
    );
  }
}
