import { Fragment } from 'react';

export default function Home({ v }) {
  return (
    <>
      <svg aria-hidden="true" viewBox="-250 -250 500 500" style={{ position: "absolute", left: v.at.star, top: "40px", width: "820px", height: "820px" }}>
        <polygon fill="#FF4500" stroke="#FF4500" strokeWidth="18" strokeLinejoin="round" points="0,-235 22,-70 138,-190 66,-42 232,-72 78,0 232,72 66,42 138,190 22,70 0,235 -22,70 -138,190 -66,42 -232,72 -78,0 -232,-72 -66,-42 -138,-190 -22,-70" />
      </svg>
      <svg role="img" aria-label="BRENDAN'S" viewBox={v.title.box} style={{ position: "absolute", left: "0", top: "-2px", width: v.stage.w, height: "260px", overflow: "visible", pointerEvents: "none" }}>
        <text x="-24" y="200" textLength={v.title.length} lengthAdjust="spacingAndGlyphs" fill="#0B1236" style={{ fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "270px", letterSpacing: "-0.04em" }}>
          BRENDAN'S
        </text>
      </svg>
      <svg role="img" aria-label="FAVORITES" viewBox={v.title.box} style={{ position: "absolute", left: "0", top: v.title.bottom, width: v.stage.w, height: "260px", overflow: "visible", pointerEvents: "none" }}>
        <text x="-24" y="200" textLength={v.title.length} lengthAdjust="spacingAndGlyphs" fill="#0B1236" style={{ fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "270px", letterSpacing: "-0.04em" }}>
          FAVORITES
        </text>
      </svg>
      <button type="button" onClick={v.goAlbums} style={{ position: "absolute", left: v.at.a, top: v.at.row, width: "176px", height: "176px", borderRadius: "50%", border: "0", padding: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "26px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 1.5s infinite" }}>
        FAVORITE
        <br />
        ALBUMS
      </button>
      <button type="button" onClick={v.goMovies} style={{ position: "absolute", left: v.at.b, top: v.at.row, width: "176px", height: "176px", borderRadius: "50%", border: "0", padding: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "26px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 1.75s infinite" }}>
        FAVORITE
        <br />
        MOVIES
      </button>
      <button type="button" onClick={v.openList} style={{ position: "absolute", left: v.at.c, top: v.at.row, width: "176px", height: "176px", borderRadius: "50%", border: "0", padding: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "26px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 2s infinite" }}>
        MAKE YOUR
        <br />
        OWN LIST
      </button>
      <button type="button" onClick={v.openSend} style={{ position: "absolute", left: v.at.d, top: v.at.row, width: "176px", height: "176px", borderRadius: "50%", border: "0", padding: "0", background: "#F4F1E8", color: "#0B1236", font: "inherit", fontSize: "26px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 2.25s infinite" }}>
        SEND
        <br />
        RECS
      </button>
      {v.covers.map((c, n) => (
        <Fragment key={n}>
          <div data-cover="" role="img" aria-label={c.alt} onPointerDown={c.grab} style={{ position: "absolute", left: "0", top: "0", width: "120px", height: "120px", overflow: "hidden", touchAction: "none", cursor: "grab", transform: c.start }}>
            <img src="images/albums.jpg" alt="" draggable={false} style={{ position: "absolute", width: "960px", height: "960px", maxWidth: "none", left: c.x, top: c.y, pointerEvents: "none" }} />
          </div>
        </Fragment>
      ))}
    </>
  );
}
