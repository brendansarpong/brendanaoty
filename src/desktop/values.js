import { ALBUMS, FILMS, FILM_SPRITE, POSTERS } from '../data.js';

const sheet = (id, size) => ({ art: `${size}px`, sheet: `${size * 8}px`, x: `${-(id % 8) * size}px`, y: `${-Math.floor(id / 8) * size}px` });

const poster = (i, w) => ({ w: `${w}px`, h: `${w * 1.5}px`, ...(POSTERS[i]
  ? { src: POSTERS[i], sw: `${w}px`, sh: `${w * 1.5}px`, x: '0px', y: '0px' }
  : { src: FILM_SPRITE, sw: `${w * 8}px`, sh: `${w * 3}px`, x: `${-(i % 8) * w}px`, y: `${-Math.floor(i / 8) * w * 1.5}px` }) });

export default function desktop(v, state) {
  const films = v.filmRows.map((row, n) => ({ ...row, ...poster(FILMS[n][0], n < 5 ? 152 : 46) }));
  return {
    ...v,
    features: v.albumRows.slice(0, 3).map(row => ({ ...row, ...sheet(row.id, 230) })),
    rest: v.albumRows.slice(3).map(row => ({ ...row, ...sheet(row.id, 64) })),
    topFilms: films.slice(0, 5),
    restFilms: films.slice(5),
    content: v.albumsOpen || v.moviesOpen ? (state.closing ? 'vanish .12s ease-out forwards' : 'fade .3s ease-out backwards') : 'none',
    drawer: state.open || state.sending || !!state.extra,
    sheetLeft: '196px',
    sheetTop: '386px',
    sheetDisc: 'none',
    sheetContent: state.leaving ? 'vanish .2s ease-out forwards' : 'fade .25s ease-out backwards'
  };
}
