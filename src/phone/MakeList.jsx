import { Fragment } from 'react';

export default function MakeList({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", overflow: "hidden", zIndex: 3 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.sheetLeft, top: v.sheetTop, width: "128px", height: "128px", borderRadius: "50%", background: "#F4F1E8", transform: "scale(15)", animation: v.sheetDisc }} />
        <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "40px 20px 20px", animation: v.sheetContent, color: "#0B1236", display: "flex", flexDirection: "column", fontWeight: 500, userSelect: "text" }}>
          <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: "12px", animation: v.sheetUp }}>
            <div style={{ display: "flex", flex: "none", justifyContent: "space-between", minHeight: v.head, alignItems: "flex-start" }}>
              <h2 style={{ margin: "0", fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "64px", lineHeight: "0.92", letterSpacing: "-0.05em", maxWidth: "280px" }}>
                MAKE YOUR OWN AOTY LIST
              </h2>
              <button type="button" onClick={v.closeList} aria-label="Close" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "inherit", fontSize: "30px" }}>
                ×
              </button>
            </div>
            <input aria-label="Search albums" placeholder="Search albums" value={v.query} onChange={v.setQuery} onKeyDown={v.enter} style={{ height: "48px", flex: "none", padding: "0 14px", border: "2px solid #0B1236", background: "#FFFFFF", font: "inherit", fontSize: "16px" }} />
            <div style={{ flex: "none", display: "flex", flexDirection: "column" }}>
              {v.matches.map((s, n) => (
                <Fragment key={n}>
                  <button type="button" onClick={s.add} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "6px", border: "0", borderBottom: "1px solid #D8D4C8", background: "#FFFFFF", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
                    <span style={{ width: "44px", height: "44px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                      <img src={s.src} alt="" crossOrigin="anonymous" onError={v.hideImage} style={{ position: "absolute", width: s.sheet, height: s.sheet, maxWidth: "none", left: s.x, top: s.y, objectFit: "cover" }} />
                    </span>
                    <span style={{ minWidth: "0", display: "flex", flexDirection: "column", fontFamily: "'Manrope', sans-serif" }}>
                      <span style={{ fontWeight: 800, fontSize: "14px" }}>
                        {s.title}
                      </span>
                      <span style={{ fontSize: "12px" }}>
                        {s.artist}
                      </span>
                    </span>
                  </button>
                </Fragment>
              ))}
              {v.custom && (
                <>
                  <button type="button" onClick={v.addCustom} style={{ minHeight: "44px", border: "0", background: "#FFFFFF", color: "inherit", font: "inherit", fontSize: "14px", cursor: "pointer" }}>
                    Add “{v.query}”
                  </button>
                </>
              )}
            </div>
          </div>
          <div style={{ flex: "1", minHeight: "0", marginTop: "12px", overflowY: "auto", animation: v.sheetDown }}>
            {v.picks.map((p, n) => (
              <Fragment key={n}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 0", borderBottom: "1px solid #0B1236" }}>
                  <span style={{ width: "24px", flex: "none", fontWeight: 700, fontSize: "20px" }}>
                    {p.rank}
                  </span>
                  <span style={{ width: "56px", height: "56px", flex: "none", background: "#0B1236", position: "relative" }}>
                    {p.hasArt && (
                      <>
                        <span style={{ width: "56px", height: "56px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                          <img src={p.src} alt="" crossOrigin="anonymous" onError={v.hideImage} style={{ position: "absolute", width: p.sheet, height: p.sheet, maxWidth: "none", left: p.x, top: p.y, objectFit: "cover" }} />
                        </span>
                      </>
                    )}
                  </span>
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", fontFamily: "'Manrope', sans-serif" }}>
                    <span style={{ fontWeight: 800, fontSize: "14px" }}>
                      {p.title}
                    </span>
                    <span style={{ fontSize: "12px" }}>
                      {p.artist}
                    </span>
                  </span>
                  <button type="button" onClick={p.up} aria-label="Move up" style={{ width: "40px", height: "44px", flex: "none", border: "0", background: "none", color: "inherit", fontSize: "22px", cursor: "pointer" }}>
                    ↑
                  </button>
                  <button type="button" onClick={p.remove} aria-label="Remove" style={{ width: "40px", height: "44px", flex: "none", border: "0", background: "none", color: "inherit", fontSize: "22px", cursor: "pointer" }}>
                    ×
                  </button>
                </div>
              </Fragment>
            ))}
          </div>
          {v.hasPicks && (
            <>
              <button type="button" onClick={v.makeShot} style={{ minHeight: "48px", flex: "none", marginTop: "10px", border: "0", background: "#FF4500", color: "#0B1236", font: "inherit", fontWeight: 900, fontSize: "15px", cursor: "pointer" }}>
                Create share image
              </button>
            </>
          )}
          {v.hasShot && (
            <>
              <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "20px", background: "#0B1236", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
                <img src={v.shot} alt="Your album of the year list" style={{ flex: "1", minHeight: "0", maxWidth: "100%", objectFit: "contain", WebkitTouchCallout: "default" }} />
                <button type="button" onClick={v.saveShot} style={{ width: "100%", minHeight: "48px", flex: "none", border: "0", background: "#FF4500", color: "#0B1236", font: "inherit", fontWeight: 900, fontSize: "15px", cursor: "pointer" }}>
                  Save to phone
                </button>
                <button type="button" onClick={v.closeShot} style={{ minHeight: "44px", flex: "none", border: "0", background: "none", color: "#F4F1E8", font: "inherit", fontSize: "14px", cursor: "pointer" }}>
                  Back to list
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
