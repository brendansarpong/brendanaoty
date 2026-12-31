import { Fragment } from 'react';

export default function Movies({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.at.b, top: v.at.top1, width: "128px", height: "128px", borderRadius: "50%", background: "#14181C", transform: "scale(14)", animation: v.disc }} />
        <div style={{ position: "absolute", inset: "0", animation: v.content }}>
          <div style={{ position: "absolute", inset: "0", background: "#14181C", color: "#FFFFFF", fontWeight: 500, overflowY: "auto" }}>
            <div style={{ position: "relative", overflow: "hidden", padding: "82px 16px 18px", background: "#2C3440", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <h2 style={{ position: "relative", margin: "0 0 0 -4px", fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "48px", lineHeight: "1", letterSpacing: "-0.04em", color: "#F4F1E8", animation: v.up }}>
                FAVORITE
                <br />
                MOVIES
              </h2>
              <div style={{ position: "relative", animation: v.up }}>
                <span style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a href="https://letterboxd.com/n0tbrendan/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "22px", background: "#00E054", color: "#0B0F0C", fontSize: "14px", fontWeight: 700, textDecoration: "none" }}>
                    My Letterboxd
                  </a>
                  <button type="button" onClick={v.openFilmAwards} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", border: "2px solid #FF8000", borderRadius: "22px", background: "#14181C", color: "#FFFFFF", font: "inherit", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#FF8000">
                      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
                    </svg>
                    Awards
                  </button>
                </span>
              </div>
              <div style={{ animation: v.up }}>
                <div aria-hidden="true" style={{ position: "relative", display: "flex", gap: "3px", width: "120px", height: "8px" }}>
                  <span style={{ flex: "1", background: "#FF8000", animation: "hop 2.8s ease-in-out 1.2s infinite" }} />
                  <span style={{ flex: "1", background: "#00E054", animation: "hop 2.8s ease-in-out 1.35s infinite" }} />
                  <span style={{ flex: "1", background: "#40BCF4", animation: "hop 2.8s ease-in-out 1.5s infinite" }} />
                </div>
              </div>
            </div>
            <div style={{ padding: "0 12px 30px" }}>
              {v.filmRows.map((r, n) => (
                <Fragment key={n}>
                  <div style={{ borderBottom: "1px solid #2C3440", animation: r.enter }}>
                    <button type="button" style={{ width: "100%", border: "0", background: "none", padding: "9px 0", color: "inherit", font: "inherit", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", cursor: "default" }}>
                      <span style={{ width: "28px", flex: "none", textAlign: "center", fontWeight: 700, fontSize: r.rankSize, color: r.rankColor }}>
                        {r.rank}
                      </span>
                      <span style={{ width: r.w, height: r.h, flex: "none", position: "relative", overflow: "hidden", borderRadius: "4px" }}>
                        <img src={r.src} alt="" style={{ position: "absolute", width: r.sw, height: r.sh, maxWidth: "none", left: r.x, top: r.y }} />
                      </span>
                      <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: r.titleSize, lineHeight: "1.35" }}>
                          {r.title}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span role="img" aria-label={r.ratingLabel} style={{ position: "relative", display: "inline-block", fontSize: "12px", lineHeight: "1", color: "#456173", whiteSpace: "nowrap" }}>
                            ★★★★★
                            <span style={{ position: "absolute", left: "0", top: "0", overflow: "hidden", width: r.fill, color: "#00E054" }}>
                              ★★★★★
                            </span>
                          </span>
                          <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill={r.heart}>
                            <path d="M12 21S2 14.500 2 8.200C2 5 4.500 3 7.200 3c2 0 3.800 1.100 4.800 2.800C13 4.100 14.800 3 16.800 3 19.500 3 22 5 22 8.200 22 14.500 12 21 12 21z" />
                          </svg>
                        </span>
                      </span>
                      <span style={{ width: "80px", flex: "none", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", color: "#99AABB" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px" }}>
                          {r.again && (
                            <>
                              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                                <path d="M21 3v5h-5" />
                                <path d="M21 12a9 9 0 0 1-15 6.700L3 16" />
                                <path d="M3 21v-5h5" />
                              </svg>
                            </>
                          )}
                          {r.times}
                        </span>
                        <span style={{ padding: "3px 5px", borderRadius: "3px", background: "#2C3440", fontSize: "11px", lineHeight: "1.6", whiteSpace: "pre", textAlign: "right" }}>
                          {r.format}
                        </span>
                      </span>
                    </button>
                    <p style={{ margin: "0", padding: "0 0 12px 38px", whiteSpace: "pre-line", fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.65", color: "#C4CCD4" }}>
                      {r.review}
                    </p>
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
        <div aria-hidden="true" style={{ position: "absolute", left: v.at.b, top: v.at.top1, width: "128px", height: "128px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#F4F1E8", fontSize: "20px", lineHeight: "1.15", pointerEvents: "none", opacity: 0, animation: v.label }}>
          FAVORITE
          <br />
          MOVIES
        </div>
      </div>
    </>
  );
}
