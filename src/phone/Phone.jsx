import Home from './Home.jsx';
import Albums from './Albums.jsx';
import Movies from './Movies.jsx';
import MakeList from './MakeList.jsx';
import SendRecs from './SendRecs.jsx';
import MusicAwards from './MusicAwards.jsx';
import FilmAwards from './FilmAwards.jsx';
import Argue from './Argue.jsx';

export default function Phone({ v }) {
  return (
    <div ref={v.setRoot} onPointerMove={v.move} onPointerUp={v.release} onPointerCancel={v.release} style={{ position: "relative", width: v.stage.w, height: v.stage.h, overflow: "hidden", background: "#0047AB", fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, userSelect: "none" }}>
      <Home v={v} />
      {v.albumsOpen && <Albums v={v} />}
      {v.moviesOpen && <Movies v={v} />}
      {v.open && <MakeList v={v} />}
      {v.sending && <SendRecs v={v} />}
      {v.musicAwards && <MusicAwards v={v} />}
      {v.filmAwards && <FilmAwards v={v} />}
      {v.arguing && <Argue v={v} />}
    </div>
  );
}
