export default function FilmAwards({ v }) {
  return (
    <>
      <div style={{ position: "absolute", inset: "0", overflow: "hidden", zIndex: 3 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: v.sheetLeft, top: v.sheetTop, width: "128px", height: "128px", borderRadius: "50%", background: "#14181C", transform: "scale(15)", animation: v.sheetDisc }} />
        <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "40px 20px 20px", animation: v.sheetContent, color: "#F4F1E8", display: "flex", flexDirection: "column", fontWeight: 500, userSelect: "text" }}>
          <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: "12px", animation: v.sheetUp }}>
            <div style={{ display: "flex", flex: "none", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: "0", fontFamily: "'Libre Baskerville', serif", fontWeight: 700, fontSize: "34px" }}>
                AWARDS
              </h2>
              <button type="button" onClick={v.closeAwards} aria-label="Close" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "inherit", fontSize: "30px" }}>
                ×
              </button>
            </div>
          </div>
          <div style={{ flex: "1", minHeight: "0", marginTop: "12px", overflowY: "auto", animation: v.sheetDown }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                    {v.text.viewingTitle}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "20px", lineHeight: "1.25", whiteSpace: "pre-line" }}>
                    {v.text.viewingPick}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: "13px", lineHeight: "1.5", whiteSpace: "pre-line" }}>
                    {v.text.viewingNote}
                  </span>
                </div>
                <span style={{ width: "64px", height: "96px", flex: "none", position: "relative", overflow: "hidden", borderRadius: "4px" }}>
                  <img src="images/films.jpg" alt="" style={{ position: "absolute", width: "512px", height: "192px", maxWidth: "none", left: "-128px", top: "0px" }} />
                </span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                    {v.text.theaterTitle}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "20px", lineHeight: "1.25", whiteSpace: "pre-line" }}>
                    {v.text.theaterPick}
                  </span>
                </div>
              </div>
              <img src="images/lincoln-square.jpg" alt="The Lincoln Square marquee lit in red neon" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />
              <a href="https://www.cntraveler.com/activities/new-york/amc-lincoln-square-13" target="_blank" rel="noopener" style={{ display: "block", marginTop: "-6px", fontSize: "10px", color: "#8C969F", textDecoration: "none" }}>
                Photo: Condé Nast Traveler
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                    {v.text.essayTitle}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "20px", lineHeight: "1.25", whiteSpace: "pre-line" }}>
                    {v.text.essayPick}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: "13px", lineHeight: "1.5", whiteSpace: "pre-line" }}>
                    {v.text.essayNote}
                  </span>
                </div>
                <span style={{ width: "64px", height: "96px", flex: "none", position: "relative", overflow: "hidden", borderRadius: "4px" }}>
                  <img src="images/films.jpg" alt="" style={{ position: "absolute", width: "512px", height: "192px", maxWidth: "none", left: "-320px", top: "0px" }} />
                </span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                    {v.text.fellTitle}
                  </span>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "20px", lineHeight: "1.25", whiteSpace: "pre-line" }}>
                    {v.text.fellPick}
                  </span>
                </div>
                <span style={{ width: "64px", height: "96px", flex: "none", position: "relative", overflow: "hidden", borderRadius: "4px" }}>
                  <img src="images/films.jpg" alt="" style={{ position: "absolute", width: "512px", height: "192px", maxWidth: "none", left: "0px", top: "0px" }} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
