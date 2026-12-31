import { Fragment } from 'react';

export default function Home({ v }) {
  return (
    <>
      <svg aria-hidden="true" viewBox="-250 -250 500 500" style={{ position: "absolute", left: v.at.star, top: "55px", width: "500px", height: "500px", animation: "spin 90s linear infinite" }}>
        <polygon fill="#FF4500" stroke="#FF4500" strokeWidth="18" strokeLinejoin="round" points="0,-235 22,-70 138,-190 66,-42 232,-72 78,0 232,72 66,42 138,190 22,70 0,235 -22,70 -138,190 -66,42 -232,72 -78,0 -232,-72 -66,-42 -138,-190 -22,-70" />
      </svg>
      <svg role="img" aria-label="BRENDAN'S FAVORITES" viewBox={v.title.box} style={{ position: "absolute", left: "0", top: "0", width: v.stage.w, height: v.stage.h, pointerEvents: "none", fontSize: "104px", letterSpacing: "-0.04em" }}>
        <g fill="#0B1236" textLength={v.title.length}>
          <text x="-17" y="116" textLength={v.title.length} lengthAdjust="spacingAndGlyphs">
            BRENDAN'S
          </text>
          <text x="-17" y={v.title.bottom} textLength={v.title.length} lengthAdjust="spacingAndGlyphs">
            FAVORITES
          </text>
        </g>
      </svg>
      <button type="button" onClick={v.goAlbums} style={{ position: "absolute", left: v.at.a, top: v.at.top1, width: "128px", height: "128px", padding: "0", borderRadius: "50%", border: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "20px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 1.5s infinite" }}>
        FAVORITE
        <br />
        ALBUMS
      </button>
      <button type="button" onClick={v.goMovies} style={{ position: "absolute", left: v.at.b, top: v.at.top1, width: "128px", height: "128px", padding: "0", borderRadius: "50%", border: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "20px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 1.75s infinite" }}>
        FAVORITE
        <br />
        MOVIES
      </button>
      <button type="button" onClick={v.openList} style={{ position: "absolute", left: v.at.a, top: v.at.top2, width: "128px", height: "128px", padding: "0", borderRadius: "50%", border: "0", background: "#0B1236", color: "#F4F1E8", font: "inherit", fontSize: "20px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 2s infinite" }}>
        MAKE YOUR
        <br />
        OWN LIST
      </button>
      <button type="button" onClick={v.openSend} style={{ position: "absolute", left: v.at.b, top: v.at.top2, width: "128px", height: "128px", padding: "0", borderRadius: "50%", border: "0", background: "#F4F1E8", color: "#0B1236", font: "inherit", fontSize: "20px", lineHeight: "1.15", cursor: "pointer", animation: "pulse 6s ease-in-out 2.25s infinite" }}>
        SEND
        <br />
        RECS
      </button>
      {v.covers.map((c, n) => (
        <Fragment key={n}>
          <div data-cover="" role="img" aria-label={c.alt} onPointerDown={c.grab} style={{ position: "absolute", left: "0", top: "0", width: v.at.cover, height: v.at.cover, overflow: "hidden", touchAction: "none", cursor: "grab", transform: c.start }}>
            <img src="images/albums.jpg" alt="" draggable={false} style={{ position: "absolute", width: v.at.sheet, height: v.at.sheet, maxWidth: "none", left: c.x, top: c.y, pointerEvents: "none" }} />
          </div>
        </Fragment>
      ))}
    </>
  );
}
