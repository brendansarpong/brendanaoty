import Home from './Home.jsx';
import Albums from './Albums.jsx';
import Movies from './Movies.jsx';
import Drawer from './Drawer.jsx';

export default function Desktop({ v }) {
  return (
    <div ref={v.setRoot} onPointerMove={v.move} onPointerUp={v.release} onPointerCancel={v.release} style={{ position: "relative", width: v.stage.w, height: v.stage.h, overflow: "hidden", background: "#0047AB", fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, userSelect: "none" }}>
      <Home v={v} />
      {v.albumsOpen && <Albums v={v} />}
      {v.moviesOpen && <Movies v={v} />}
      {v.drawer && <Drawer v={v} />}
    </div>
  );
}
