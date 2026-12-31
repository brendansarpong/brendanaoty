import { Fragment } from 'react';

export default function Albums({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", display: "flex", background: "#121212", color: "#FFFFFF", fontWeight: 500, animation: v.content }}>
        <div style={{ position: "relative", overflow: "hidden", width: "440px", flex: "none", boxSizing: "border-box", padding: "130px 36px 36px", background: "linear-gradient(#2A2A2A,#1A1A1A)", display: "flex", flexDirection: "column", gap: "22px", alignItems: "flex-start" }}>
          <img src="images/spotify.png" alt="" style={{ position: "absolute", right: "-190px", top: "-180px", width: "420px", height: "420px", opacity: 0.5, pointerEvents: "none" }} />
          <h2 style={{ position: "relative", margin: "0 0 0 -8px", fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "60px", lineHeight: "1", letterSpacing: "-0.04em", color: "#F4F1E8" }}>
            FAVORITE
            <br />
            ALBUMS
          </h2>
          <div style={{ position: "relative", display: "flex", gap: "10px" }}>
            <a href="https://open.spotify.com/user/brendansarpong" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "22px", background: "#1DB954", color: "#0B0F0C", fontSize: "14px", fontWeight: 700, textDecoration: "none" }}>
              My Spotify
            </a>
            <button type="button" onClick={v.openMusicAwards} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", border: "2px solid #1DB954", borderRadius: "22px", background: "#14181C", color: "#FFFFFF", font: "inherit", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#1DB954">
                <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
              </svg>
              Awards
            </button>
          </div>
          <div style={{ marginTop: "auto", width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
            {v.hasPick && (
              <>
                <div style={{ padding: "14px", borderRadius: "10px", background: "#1DB954", color: "#0B0F0C", display: "flex", alignItems: "center", gap: "12px" }}>
                  {v.pickArt && (
                    <>
                      <span style={{ width: "56px", height: "56px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                        <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: "448px", height: "448px", maxWidth: "none", left: v.pickX, top: v.pickY }} />
                      </span>
                    </>
                  )}
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", fontFamily: "'Manrope', sans-serif" }}>
                    <span style={{ fontSize: "13px" }}>
                      {v.pickKind}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: "16px" }}>
                      {v.pickTitle}
                    </span>
                    <span style={{ fontSize: "13px" }}>
                      {v.pickArtist}
                    </span>
                  </span>
                  <button type="button" onClick={v.clearPick} aria-label="Close" style={{ border: "0", background: "none", fontSize: "26px", color: "inherit", cursor: "pointer" }}>
                    ×
                  </button>
                </div>
              </>
            )}
            <button type="button" onClick={v.randomSong} style={{ minHeight: "52px", width: "100%", padding: "0 18px", border: "0", borderRadius: "10px", background: "#2A2A2A", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>
              Song rec
            </button>
            <button type="button" onClick={v.randomAlbum} style={{ minHeight: "52px", width: "100%", padding: "0 18px", border: "0", borderRadius: "10px", background: "#2A2A2A", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>
              Album rec
            </button>
            <button type="button" onClick={v.openArgue} style={{ minHeight: "52px", width: "100%", padding: "0 18px", border: "0", borderRadius: "10px", background: "#2A2A2A", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>
              Argue with me
            </button>
          </div>
        </div>
        <div style={{ flex: "1", minWidth: "0", overflowY: "auto", padding: "40px 48px" }}>
          <div style={{ display: "flex", gap: "32px", borderBottom: "1px solid #2A2A2A", marginBottom: "28px" }}>
            <button type="button" onClick={v.showAlbumList} style={{ minHeight: "52px", border: "0", borderBottom: `3px solid ${v.albumChip}`, padding: "0", background: "none", color: v.albumInk, font: "inherit", fontSize: "18px", fontWeight: 800, cursor: "pointer" }}>
              Albums
            </button>
            <button type="button" onClick={v.showSongList} style={{ minHeight: "52px", border: "0", borderBottom: `3px solid ${v.songChip}`, padding: "0", background: "none", color: v.songInk, font: "inherit", fontSize: "18px", fontWeight: 800, cursor: "pointer" }}>
              Songs of the year
            </button>
          </div>
          {v.onAlbums && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 230px)", justifyContent: "space-between", marginBottom: "32px" }}>
                {v.features.map((r, n) => (
                  <Fragment key={n}>
                    <button type="button" style={{ border: "0", padding: "0", background: "none", color: "inherit", font: "inherit", textAlign: "left", display: "flex", flexDirection: "column", gap: "8px", cursor: "pointer" }}>
                      <span style={{ width: r.art, height: r.art, flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                        <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: r.sheet, height: r.sheet, maxWidth: "none", left: r.x, top: r.y }} />
                      </span>
                      <span style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                        <span style={{ fontWeight: 900, fontSize: r.rankSize, color: "#1DB954" }}>
                          {r.rank}
                        </span>
                        <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "18px", lineHeight: "1.3" }}>
                          {r.title}
                        </span>
                      </span>
                      <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: "14px", color: "#B3B3B3" }}>
                        {r.artist}
                      </span>
                      <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", color: "#E9D29A", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                        {r.review}
                      </span>
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "32px" }}>
                {v.rest.map((r, n) => (
                  <Fragment key={n}>
                    {r.honorable && (
                      <>
                        <h3 style={{ gridColumn: "1 / -1", margin: "0", padding: "30px 0 10px", borderBottom: "1px solid #3A3A3A", fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "20px", color: "#F4F1E8" }}>
                          Honorable mentions
                        </h3>
                      </>
                    )}
                    <button type="button" style={{ border: "0", borderBottom: "1px solid #262626", padding: "10px 0", background: "none", color: "inherit", font: "inherit", textAlign: "left", display: "flex", alignItems: "center", gap: "14px", cursor: "default" }}>
                      <span style={{ width: "28px", flex: "none", textAlign: "center", fontWeight: 700, fontSize: r.rankSize, color: r.rankColor }}>
                        {r.rank}
                      </span>
                      <span style={{ width: r.art, height: r.art, flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                        <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: r.sheet, height: r.sheet, maxWidth: "none", left: r.x, top: r.y }} />
                      </span>
                      <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "'Manrope', sans-serif" }}>
                        <span style={{ fontWeight: 800, fontSize: "15px" }}>
                          {r.title}
                        </span>
                        <span style={{ fontSize: "13px", color: "#B3B3B3" }}>
                          {r.artist}
                        </span>
                        <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", color: "#E9D29A", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                          {r.review}
                        </span>
                      </span>
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
          {v.onSongs && (
            <>
              <a href="https://open.spotify.com/playlist/5NjF4KDfkzYXyYNAavhcUp" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", marginBottom: "16px", borderRadius: "24px", background: "#FFFFFF", color: "#0B0F0C", fontSize: "14px", fontWeight: 800, textDecoration: "none" }}>
                Open the playlist on Spotify
              </a>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", columnGap: "24px" }}>
                {v.songRows.map((t, n) => (
                  <Fragment key={n}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 0", borderBottom: "1px solid #262626", fontFamily: "'Manrope', sans-serif" }}>
                      <span style={{ fontWeight: 800, fontSize: "15px" }}>
                        {t.title}
                      </span>
                      <span style={{ fontSize: "13px", color: "#B3B3B3" }}>
                        {t.artist}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          )}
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
