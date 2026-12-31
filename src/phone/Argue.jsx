export default function Argue({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", overflow: "hidden", zIndex: 3 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.sheetLeft, top: v.sheetTop, width: "128px", height: "128px", borderRadius: "50%", background: "#F4F1E8", transform: "scale(15)", animation: v.sheetDisc }} />
        <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "40px 20px 20px", animation: v.sheetContent, color: "#0B1236", display: "flex", flexDirection: "column", fontWeight: 500, userSelect: "text" }}>
          <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: "12px", animation: v.sheetUp }}>
            <div style={{ display: "flex", flex: "none", justifyContent: "space-between", minHeight: v.head, alignItems: "flex-start" }}>
              <h2 style={{ margin: "0", fontFamily: "'Schibsted Grotesk', sans-serif", fontWeight: 900, fontSize: "64px", lineHeight: "0.92", letterSpacing: "-0.05em", maxWidth: "280px" }}>
                ARGUE WITH ME
              </h2>
              <button type="button" onClick={v.closeArgue} aria-label="Close" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "inherit", fontSize: "30px" }}>
                ×
              </button>
            </div>
            <p style={{ margin: "0", fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontSize: "16px", lineHeight: "1.6" }}>
              {"If you think I'm wrong about something tell me below "}
            </p>
            <textarea aria-label="Your critique" rows="7" value={v.rant} onChange={v.setRant} style={{ boxSizing: "border-box", width: "100%", flex: "none", padding: "14px", border: "2px solid #0B1236", background: "#FFFFFF", color: "#0B1236", font: "inherit", fontSize: "16px", resize: "none" }} />
            <button type="button" onClick={v.yell} style={{ height: "48px", flex: "none", border: "0", background: "#FF4500", color: "#0B1236", font: "inherit", fontWeight: 900, fontSize: "17px", cursor: "pointer" }}>
              {v.yellLabel}
            </button>
          </div>
          <div />
        </div>
      </div>
    </>
  );
}
