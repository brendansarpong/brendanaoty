import { Fragment } from 'react';

export default function Movies({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", display: "flex", background: "#14181C", color: "#FFFFFF", fontWeight: 500, animation: v.content }}>
        <div style={{ position: "relative", overflow: "hidden", width: "440px", flex: "none", boxSizing: "border-box", padding: "130px 36px 36px", background: "#2C3440", display: "flex", flexDirection: "column", gap: "22px", alignItems: "flex-start" }}>
          <h2 style={{ position: "relative", margin: "0 0 0 -8px", fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "60px", lineHeight: "1", letterSpacing: "-0.04em", color: "#F4F1E8" }}>
            FAVORITE
            <br />
            MOVIES
          </h2>
          <div style={{ position: "relative", display: "flex", gap: "10px" }}>
            <a href="https://letterboxd.com/n0tbrendan/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "22px", background: "#00E054", color: "#0B0F0C", fontSize: "14px", fontWeight: 700, textDecoration: "none" }}>
              My Letterboxd
            </a>
            <button type="button" onClick={v.openFilmAwards} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", border: "2px solid #FF8000", borderRadius: "22px", background: "#14181C", color: "#FFFFFF", font: "inherit", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#FF8000">
                <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
              </svg>
              Awards
            </button>
          </div>
          <div style={{ animation: "none" }}>
            <div aria-hidden="true" style={{ position: "relative", display: "flex", gap: "3px", width: "120px", height: "8px" }}>
              <span style={{ flex: "1", background: "#FF8000", animation: "hop 2.8s ease-in-out 1.2s infinite" }} />
              <span style={{ flex: "1", background: "#00E054", animation: "hop 2.8s ease-in-out 1.35s infinite" }} />
              <span style={{ flex: "1", background: "#40BCF4", animation: "hop 2.8s ease-in-out 1.5s infinite" }} />
            </div>
          </div>
        </div>
        <div style={{ flex: "1", minWidth: "0", overflowY: "auto", padding: "56px 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 152px)", justifyContent: "space-between", alignItems: "start", marginBottom: "36px" }}>
            {v.topFilms.map((r, n) => (
              <Fragment key={n}>
                <button type="button" style={{ border: "0", padding: "0", background: "none", color: "inherit", font: "inherit", textAlign: "left", display: "flex", flexDirection: "column", gap: "8px", cursor: "pointer" }}>
                  <span style={{ fontWeight: 900, fontSize: "30px", color: "#FF8000" }}>
                    {r.rank}
                  </span>
                  <span style={{ width: r.w, height: r.h, flex: "none", position: "relative", overflow: "hidden", borderRadius: "6px", display: "block" }}>
                    <img src={r.src} alt="" style={{ position: "absolute", width: r.sw, height: r.sh, maxWidth: "none", left: r.x, top: r.y }} />
                  </span>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "15px", lineHeight: "1.35" }}>
                    {r.title}
                  </span>
                  <span role="img" aria-label={r.ratingLabel} style={{ position: "relative", display: "inline-block", alignSelf: "flex-start", fontSize: "14px", lineHeight: "1", color: "#456173", whiteSpace: "nowrap" }}>
                    ★★★★★
                    <span style={{ position: "absolute", left: "0", top: "0", overflow: "hidden", width: r.fill, color: "#00E054" }}>
                      ★★★★★
                    </span>
                  </span>
                  <span style={{ fontSize: "13px", color: "#99AABB" }}>
                    {r.times}{" "}{r.format}
                  </span>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", color: "#A7A7A7", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                    {r.review}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "32px" }}>
            {v.restFilms.map((r, n) => (
              <Fragment key={n}>
                <div style={{ borderBottom: "1px solid #2C3440", padding: "10px 0", display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ width: "28px", flex: "none", textAlign: "center", fontWeight: 700, fontSize: r.rankSize, color: r.rankColor }}>
                    {r.rank}
                  </span>
                  <span style={{ width: r.w, height: r.h, flex: "none", position: "relative", overflow: "hidden", borderRadius: "6px", display: "block" }}>
                    <img src={r.src} alt="" style={{ position: "absolute", width: r.sw, height: r.sh, maxWidth: "none", left: r.x, top: r.y }} />
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "15px" }}>
                      {r.title}
                    </span>
                    <span role="img" aria-label={r.ratingLabel} style={{ position: "relative", display: "inline-block", alignSelf: "flex-start", fontSize: "14px", lineHeight: "1", color: "#456173", whiteSpace: "nowrap" }}>
                      ★★★★★
                      <span style={{ position: "absolute", left: "0", top: "0", overflow: "hidden", width: r.fill, color: "#00E054" }}>
                        ★★★★★
                      </span>
                    </span>
                    <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", color: "#A7A7A7", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                      {r.review}
                    </span>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", fontSize: "12px", color: "#99AABB" }}>
                    <span>
                      {r.times}
                    </span>
                    <span style={{ whiteSpace: "pre", textAlign: "right" }}>
                      {r.format}
                    </span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <button type="button" onClick={v.goHome} aria-label="Back" style={{ position: "absolute", left: "16px", top: "16px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "0", background: "rgba(0,0,0,0.55)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 2 }}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>
      </div>
    </>
  );
}
