import { Fragment } from 'react';

export default function Albums({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.at.a, top: v.at.top1, width: "128px", height: "128px", borderRadius: "50%", background: "#121212", transform: "scale(14)", animation: v.disc }} />
        <div style={{ position: "absolute", inset: "0", animation: v.content }}>
          <div style={{ position: "absolute", inset: "0", background: "#121212", color: "#FFFFFF", fontWeight: 500, display: "flex", flexDirection: "column" }}>
            <div style={{ flex: "1", minHeight: "0", overflowY: "auto" }}>
              <div style={{ position: "relative", overflow: "hidden", padding: "82px 16px 18px", background: "linear-gradient(#2A2A2A,#121212)", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
                <img src="images/spotify.png" alt="" style={{ position: "absolute", right: "-149px", top: "-147px", width: "326px", height: "326px", opacity: 0.5, pointerEvents: "none" }} />
                <h2 style={{ position: "relative", margin: "0 0 0 -4px", fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "48px", lineHeight: "1", letterSpacing: "-0.04em", color: "#F4F1E8", animation: v.up }}>
                  FAVORITE
                  <br />
                  ALBUMS
                </h2>
                <div style={{ position: "relative", animation: v.up }}>
                  <span style={{ display: "flex", gap: "10px" }}>
                    <a href="https://open.spotify.com/user/brendansarpong" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "22px", background: "#1DB954", color: "#0B0F0C", fontSize: "14px", fontWeight: 700, textDecoration: "none" }}>
                      My Spotify
                    </a>
                    <button type="button" onClick={v.openMusicAwards} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", border: "2px solid #1DB954", borderRadius: "22px", background: "#14181C", color: "#FFFFFF", font: "inherit", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#1DB954">
                        <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
                      </svg>
                      Awards
                    </button>
                  </span>
                </div>
              </div>
              <div role="group" aria-label="View" style={{ display: "flex", gap: "24px", margin: "0 16px 8px", borderBottom: "1px solid #2A2A2A", animation: v.down }}>
                <button type="button" onClick={v.showAlbumList} aria-pressed={v.onAlbums} style={{ minHeight: "48px", border: "0", borderBottom: `3px solid ${v.albumChip}`, padding: "0", background: "none", color: v.albumInk, font: "inherit", fontSize: "15px", fontWeight: 800, cursor: "pointer" }}>
                  Albums
                </button>
                <button type="button" onClick={v.showSongList} aria-pressed={v.onSongs} style={{ minHeight: "48px", border: "0", borderBottom: `3px solid ${v.songChip}`, padding: "0", background: "none", color: v.songInk, font: "inherit", fontSize: "15px", fontWeight: 800, cursor: "pointer" }}>
                  Songs of the year
                </button>
              </div>
              <div style={{ padding: "0 14px 24px" }}>
                {v.onSongs && (
                  <>
                    <a href="https://open.spotify.com/playlist/5NjF4KDfkzYXyYNAavhcUp" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", margin: "4px 0 8px", borderRadius: "24px", background: "#FFFFFF", color: "#0B0F0C", fontSize: "14px", fontWeight: 800, textDecoration: "none", animation: v.down }}>
                      Open the playlist on Spotify
                    </a>
                  </>
                )}
                {v.songRows.map((t, n) => (
                  <Fragment key={n}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0 11px 6px", borderBottom: "1px solid #262626", fontFamily: "'Manrope', sans-serif", animation: t.enter }}>
                      <span style={{ fontWeight: 800, fontSize: "15px", lineHeight: "1.3" }}>
                        {t.title}
                      </span>
                      <span style={{ fontSize: "13px", color: "#B3B3B3" }}>
                        {t.artist}
                      </span>
                    </div>
                  </Fragment>
                ))}
                {v.albumRows.map((r, n) => (
                  <Fragment key={n}>
                    {r.honorable && (
                      <>
                        <h3 style={{ gridColumn: "1 / -1", margin: "0", padding: "30px 0 10px", borderBottom: "1px solid #3A3A3A", fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "20px", color: "#F4F1E8" }}>
                          Honorable mentions
                        </h3>
                      </>
                    )}
                    <div style={{ animation: r.enter }}>
                      <button type="button" style={{ width: "100%", border: "0", background: "none", padding: "9px 0", color: "inherit", font: "inherit", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", cursor: "default" }}>
                        <span style={{ width: "28px", flex: "none", textAlign: "center", fontWeight: 700, fontSize: r.rankSize, color: r.rankColor }}>
                          {r.rank}
                        </span>
                        <span style={{ width: r.art, height: r.art, flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                          <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: r.sheet, height: r.sheet, maxWidth: "none", left: r.x, top: r.y }} />
                        </span>
                        <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "'Manrope', sans-serif" }}>
                          <span style={{ fontWeight: 800, fontSize: r.titleSize, lineHeight: "1.3" }}>
                            {r.title}
                          </span>
                          <span style={{ fontSize: "13px", color: "#B3B3B3" }}>
                            {r.artist}
                          </span>
                          <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#E9D29A", whiteSpace: "pre-line" }}>
                            {r.review}
                          </span>
                        </span>
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            {v.hasPick && (
              <>
                <div style={{ position: "absolute", left: "10px", right: "10px", bottom: "78px", padding: "12px", borderRadius: "10px", background: "#1DB954", color: "#0B0F0C", display: "flex", alignItems: "center", gap: "12px", animation: "rise .35s ease-out backwards" }}>
                  {v.pickArt && (
                    <>
                      <span style={{ width: "56px", height: "56px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                        <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: "448px", height: "448px", maxWidth: "none", left: v.pickX, top: v.pickY }} />
                      </span>
                    </>
                  )}
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", fontFamily: "'Manrope', sans-serif" }}>
                    <span style={{ fontWeight: 500, fontSize: "13px" }}>
                      {v.pickKind}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: "15px", lineHeight: "1.35" }}>
                      {v.pickTitle}
                    </span>
                    <span style={{ fontSize: "12px" }}>
                      {v.pickArtist}
                    </span>
                  </span>
                  <button type="button" onClick={v.clearPick} aria-label="Close" style={{ width: "44px", height: "44px", flex: "none", border: "0", background: "none", color: "inherit", fontSize: "28px", cursor: "pointer" }}>
                    ×
                  </button>
                </div>
              </>
            )}
            <div style={{ flex: "none", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", padding: "6px 4px 10px", background: "#000000", animation: v.down }}>
              <button type="button" onClick={v.randomSong} style={{ minHeight: "56px", border: "0", padding: "0", background: "none", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", font: "inherit", fontSize: "12.5px", cursor: "pointer" }}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l11-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="17" cy="16" r="3" />
                </svg>
                Song rec
              </button>
              <button type="button" onClick={v.randomAlbum} style={{ minHeight: "56px", border: "0", padding: "0", background: "none", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", font: "inherit", fontSize: "12.5px", cursor: "pointer" }}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
                Album rec
              </button>
              <button type="button" onClick={v.openArgue} style={{ minHeight: "56px", border: "0", padding: "0", background: "none", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", font: "inherit", fontSize: "12.5px", cursor: "pointer" }}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9.500" />
                  <path d="m7 8 3.500 1.800M17 8l-3.500 1.800" />
                  <path d="M9 11.800v.1M15 11.800v.1" />
                  <path d="M8 17c1-2 2.300-2.800 4-2.800s3 .8 4 2.800" />
                </svg>
                Argue with me
              </button>
            </div>
          </div>
          <button type="button" onClick={v.goHome} aria-label="Back" style={{ position: "absolute", left: "16px", top: "16px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "0", background: "rgba(0,0,0,0.55)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 2 }}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: v.at.a, top: v.at.top1, width: "128px", height: "128px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#F4F1E8", fontSize: "20px", lineHeight: "1.15", pointerEvents: "none", opacity: 0, animation: v.label }}>
          FAVORITE
          <br />
          ALBUMS
        </div>
      </div>
    </>
  );
}
