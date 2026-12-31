export default function SendRecs({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", overflow: "hidden", zIndex: 3 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.sheetLeft, top: v.sheetTop, width: "128px", height: "128px", borderRadius: "50%", background: "#F4F1E8", transform: "scale(15)", animation: v.sheetDisc }} />
        <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "40px 20px 20px", animation: v.sheetContent, color: "#0B1236", display: "flex", flexDirection: "column", fontWeight: 500, userSelect: "text" }}>
          <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: "12px", animation: v.sheetUp }}>
            <div style={{ display: "flex", flex: "none", justifyContent: "space-between", minHeight: v.head, alignItems: "flex-start" }}>
              <h2 style={{ margin: "0", fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "64px", lineHeight: "0.92", letterSpacing: "-0.05em", maxWidth: "280px" }}>
                SEND ME YOUR RECS
              </h2>
              <button type="button" onClick={v.closeSend} aria-label="Close" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "inherit", fontSize: "30px" }}>
                ×
              </button>
            </div>
            <input aria-label="Song" placeholder="Song" value={v.song} onChange={v.setSong} style={{ height: "48px", flex: "none", padding: "0 14px", border: "2px solid #0B1236", background: "#FFFFFF", font: "inherit", fontSize: "16px" }} />
            <input aria-label="Artist" placeholder="Artist" value={v.artist} onChange={v.setArtist} style={{ height: "48px", flex: "none", padding: "0 14px", border: "2px solid #0B1236", background: "#FFFFFF", font: "inherit", fontSize: "16px" }} />
            <input aria-label="Your name" placeholder="Your name (optional)" value={v.sender} onChange={v.setSender} style={{ height: "48px", flex: "none", padding: "0 14px", border: "2px solid #0B1236", background: "#FFFFFF", font: "inherit", fontSize: "16px" }} />
            <button type="button" onClick={v.send} style={{ height: "48px", flex: "none", border: "0", background: v.accent, color: "#0B1236", font: "inherit", fontWeight: 700, fontSize: "17px" }}>
              {v.sendLabel}
            </button>
          </div>
          <div style={{ flex: "none", marginTop: "12px", display: "flex", flexDirection: "column", animation: v.sheetDown }}>
            {v.back && (
              <>
                <div style={{ padding: "20px", background: "#0B1236", color: "#F4F1E8", display: "flex", flexDirection: "column", gap: "6px", animation: "rise .4s ease-out backwards" }}>
                  {v.thanks && (
                    <span style={{ fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "28px" }}>
                      Thanks!
                    </span>
                  )}
                  <span>
                    Your rec back
                  </span>
                  <span style={{ fontSize: "20px", fontWeight: 700 }}>
                    {v.backSong}
                  </span>
                  <span>
                    {v.backArtist}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
