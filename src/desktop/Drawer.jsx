import MakeList from '../phone/MakeList.jsx';
import SendRecs from '../phone/SendRecs.jsx';
import MusicAwards from '../phone/MusicAwards.jsx';
import FilmAwards from '../phone/FilmAwards.jsx';
import Argue from '../phone/Argue.jsx';

export default function Drawer({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", zIndex: 5, background: "rgba(5,8,20,0.6)" }}>
        <div style={{ position: "absolute", top: "0", right: "0", width: "520px", height: v.stage.h, overflow: "hidden", userSelect: "none" }}>
          {v.open && <MakeList v={v} />}
          {v.sending && <SendRecs v={v} />}
          {v.musicAwards && <MusicAwards v={v} />}
          {v.filmAwards && <FilmAwards v={v} />}
          {v.arguing && <Argue v={v} />}
        </div>
      </div>
    </>
  );
}
