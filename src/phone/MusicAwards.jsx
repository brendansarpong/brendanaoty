export default function MusicAwards({ v }) {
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
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                {v.text.wishTitle}
              </span>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <img src="images/kiss-all-the-time.jpg" alt="" style={{ width: "72px", height: "72px", flex: "none", objectFit: "cover" }} />
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", lineHeight: "1.3" }}>
                    Kiss All the Time. Disco, Occasionally.
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Harry Styles
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <img src="images/lost-weekend.jpg" alt="" style={{ width: "72px", height: "72px", flex: "none", objectFit: "cover" }} />
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", lineHeight: "1.3" }}>
                    Lost Weekend
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Phoebe Bridgers
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <img src="images/tigray-funk.jpg" alt="" style={{ width: "72px", height: "72px", flex: "none", objectFit: "cover" }} />
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", lineHeight: "1.3" }}>
                    Tigray Funk
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Sideshow
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <img src="images/awesome.jpg" alt="" style={{ width: "72px", height: "72px", flex: "none", objectFit: "cover" }} />
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", lineHeight: "1.3" }}>
                    Awesome
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Heathers
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                {v.text.surpriseTitle}
              </span>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <span style={{ width: "72px", height: "72px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                  <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: "576px", height: "576px", maxWidth: "none", left: "-288px", top: "-216px" }} />
                </span>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px", lineHeight: "1.3" }}>
                    you seem pretty sad for a girl so in love
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Olivia Rodrigo
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                {v.text.introTitle}
                <br />
              </span>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <img src="images/experimental-rap.jpg" alt="" style={{ width: "72px", height: "72px", flex: "none", objectFit: "cover" }} />
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "18px", lineHeight: "1.3" }}>
                    The 1st Amendment
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", lineHeight: "1.3" }}>
                    EXPERIMENTAL RAP
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    JPEGMAFIA
                  </span>
                  {v.text.introNote && (
                    <>
                      <span style={{ fontWeight: 400, fontSize: "13px", lineHeight: "1.6", color: "#B3B3B3", whiteSpace: "pre-line" }}>
                        {v.text.introNote}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "18px 0", borderTop: "1px solid #3A3F47" }}>
              <span style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 400, fontStyle: "italic", fontSize: "13px", lineHeight: "1.5", color: "#AAB4BE", whiteSpace: "pre-line" }}>
                {v.text.verseTitle}
              </span>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <span style={{ width: "72px", height: "72px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                  <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: "576px", height: "576px", maxWidth: "none", left: "-72px", top: "0px" }} />
                </span>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "18px", lineHeight: "1.3", whiteSpace: "pre-line" }}>
                    {v.text.firstVerse}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", lineHeight: "1.3" }}>
                    A Sunflower Garden In Harlem Is Hard To Find
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    Liim
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <span style={{ width: "72px", height: "72px", flex: "none", position: "relative", overflow: "hidden", display: "block" }}>
                  <img src="images/albums.jpg" alt="" style={{ position: "absolute", width: "576px", height: "576px", maxWidth: "none", left: "-504px", top: "-144px" }} />
                </span>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px", fontFamily: "'Manrope', sans-serif" }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: "18px", lineHeight: "1.3", whiteSpace: "pre-line" }}>
                    {v.text.secondVerse}
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", lineHeight: "1.3" }}>
                    Don't Be Dumb
                  </span>
                  <span style={{ fontWeight: 500, fontSize: "13px", color: "#B3B3B3" }}>
                    A$AP Rocky
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
