// posters.jsx — Museum-grade poster set

/* POSTER 01 — WORLD WELLNESS SYSTEMS */
function PosterWorld({ mapStyle = "light", showLabels = true, showTrajectories = true }) {
  return (
    <div className="soma grain" style={{
      width: "100%", height: "100%",
      background: "var(--paper)", padding: "44px 44px 32px 44px",
      display: "flex", flexDirection: "column",
      position: "relative"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--bronze)", letterSpacing: "0.18em" }}>SOMA EARTH · PLATE I</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.18em", textAlign: "right" }}>
          ÉDITION No. 0042 / 1000<br />OPEN ACCESS · ©︎ 2026
        </div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <h1 className="serif" style={{ fontSize: 64, lineHeight: 0.95, margin: 0, letterSpacing: "-0.02em", fontWeight: "600" }}>
          World Wellness Systems
        </h1>
        <div className="serif" style={{ marginTop: 14, fontSize: 17, color: "var(--ink-2)", fontStyle: "italic", maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
          A diagrammatic atlas of how civilizations care for the human body — 138 practices across 47 cultures and six continents.
        </div>
      </div>

      {/* Hairline */}
      <div className="hr" style={{ marginBottom: 14 }} />
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.18em", marginBottom: 14 }}>
        <span>FLAT EQUIRECTANGULAR · 1 : 90,000,000</span>
        <span>◌ BREATH · ⌇ RHYTHM · ～ FLOW · ✺ RITUAL · ◎ MOBILITY · ▲ GROUNDING</span>
        <span>FIELD ED. 04 · 2026</span>
      </div>

      {/* Map */}
      <div style={{ flex: 1, minHeight: 0, border: "1px solid var(--rule)", padding: 0, background: "var(--mineral)", position: "relative" }}>
        <RealMap style={mapStyle} showLabels={showLabels} showTrajectories={showTrajectories} zoom={1.5} center={[20, 20]} minimal />
      </div>

      {/* Legend strip */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 0.9fr", gap: 22, marginTop: 18 }}>
        <div>
          <div className="tag tag-bronze" style={{ marginBottom: 8 }}>◌ READING THIS PLATE</div>
          <div className="serif" style={{ fontSize: 12.5, lineHeight: 1.55, color: "var(--ink-2)" }}>
            Each node represents a living practice. Trajectories indicate lineages of contact and translation. The latitude grid is for orientation, not authority.
          </div>
        </div>
        <div>
          <div className="tag tag-bronze" style={{ marginBottom: 8 }}>CONTINENTAL DIMENSIONS</div>
          <div className="mono" style={{ fontSize: 10, lineHeight: 1.85, color: "var(--ink-2)", letterSpacing: "0.08em" }}>
            E. ASIA ····· FLOW · BREATH<br />
            S. ASIA ····· RITUAL · CONSCIOUSNESS<br />
            AFRICA ····· RHYTHM · GROUNDING<br />
            EUROPE ···· STRUCTURE · POSTURE<br />
            AMERICAS ·· EXPRESSION · HYBRID<br />
            OCEANIA ··· ANCESTRAL · CEREMONY
          </div>
        </div>
        <div>
          <div className="tag tag-bronze" style={{ marginBottom: 8 }}>SELECTED ENTRIES</div>
          <div className="mono" style={{ fontSize: 10, lineHeight: 1.85, color: "var(--ink-2)", letterSpacing: "0.08em" }}>
            BRE-01 · TAI CHI<br />
            BRE-03 · YOGA<br />
            RHY-01 · RADIO TAISŌ<br />
            RHY-02 · ESKISTA<br />
            RIT-01 · SUFI WHIRLING<br />
            RIT-04 · HAKA
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}>
          <GlyphCompass size={110} stroke="var(--ink-2)" />
        </div>
      </div>

      <div className="hr" style={{ marginTop: 18, marginBottom: 10 }} />
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-3)" }}>
        <span>◉ SOMA EARTH</span>
        <span>THE VITALITY ARCHIVE</span>
        <span>somaearth.org / plates / i</span>
      </div>
    </div>);

}

/* POSTER 02 — MOTION GLYPH ARCHIVE */
function PosterGlyphs() {
  const glyphRows = [
  { fam: "BRE", title: "Breath", entries: ["◌", "○", "◯", "◎", "◉", "⊙", "⊚", "⊕"], note: "Cyclical · expanding · settling" },
  { fam: "RHY", title: "Rhythm", entries: ["⌇", "～", "≈", "≋", "║", "▌", "▎", "▍"], note: "Pulse · repetition · sync" },
  { fam: "FLO", title: "Flow", entries: ["～", "∿", "⊰", "⌒", "↬", "↫", "↝", "↜"], note: "Continuous · liquid · soft" },
  { fam: "RIT", title: "Ritual", entries: ["✺", "✷", "❋", "❉", "✻", "❊", "✤", "✿"], note: "Sacred · gathered · circular" },
  { fam: "MOB", title: "Mobility", entries: ["◎", "⊛", "⊜", "⌬", "⎔", "⎈", "⌖", "⌘"], note: "Articulated · jointed · open" },
  { fam: "GRO", title: "Grounding", entries: ["▲", "△", "◢", "◣", "▽", "▼", "◬", "⏊"], note: "Rooted · weighted · still" }];


  return (
    <div className="soma grain" style={{
      width: "100%", height: "100%",
      background: "var(--mineral)", padding: "44px 44px 32px 44px",
      display: "flex", flexDirection: "column"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 30 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--bronze)", letterSpacing: "0.2em" }}>SOMA EARTH · PLATE II</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.18em", textAlign: "right" }}>
          GLYPHS &amp; FAMILIES
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h1 className="serif" style={{ fontSize: 78, lineHeight: 0.95, margin: 0, letterSpacing: "-0.02em" }}>
          The Motion<br /><span style={{ fontStyle: "italic", color: "var(--ink-2)" }}>Glyph</span> Archive
        </h1>
        <div className="serif" style={{ marginTop: 16, fontSize: 16, color: "var(--ink-2)", fontStyle: "italic", maxWidth: 600 }}>
          A typology of the marks people draw with their bodies — assembled from forty centuries of practice.
        </div>
      </div>

      <div className="hr" style={{ marginBottom: 18 }} />

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr", gap: 0 }}>
        {glyphRows.map((r, i) =>
        <div key={r.fam} style={{
          display: "grid",
          gridTemplateColumns: "90px 200px 1fr 1fr 200px",
          alignItems: "center",
          padding: "16px 0",
          borderBottom: i === glyphRows.length - 1 ? "none" : "1px solid var(--rule-soft)"
        }}>
            <span className="mono" style={{ fontSize: 13, color: "var(--bronze)", letterSpacing: "0.16em" }}>{r.fam}</span>
            <span className="serif" style={{ fontSize: 30, letterSpacing: "-0.01em" }}>{r.title}</span>
            <span className="mono" style={{ fontSize: 32, color: "var(--ink)", letterSpacing: "0.18em" }}>
              {r.entries.slice(0, 4).join(" ")}
            </span>
            <span className="mono" style={{ fontSize: 28, color: "var(--ink-2)", letterSpacing: "0.18em" }}>
              {r.entries.slice(4).join(" ")}
            </span>
            <span className="serif" style={{ fontSize: 12.5, color: "var(--ink-3)", fontStyle: "italic", textAlign: "right" }}>
              {r.note}
            </span>
          </div>
        )}
      </div>

      <div className="hr" style={{ marginTop: 12, marginBottom: 10 }} />
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-3)" }}>
        <span>◉ CLASSIFICATION SYSTEM · BRE / RHY / FLO / RIT / MOB / GRO / COL / HEA / END / BAL</span>
        <span>SOMA EARTH · 2026</span>
      </div>
    </div>);

}

/* POSTER 03 — GLOBAL BREATH CULTURES */
function PosterBreath() {
  const rings = [
  { id: "BRE-01", name: "Tai Chi", place: "China", count: "6 ring · 0.5 Hz" },
  { id: "BRE-02", name: "Baduanjin", place: "China", count: "8 ring · 0.4 Hz" },
  { id: "BRE-03", name: "Yoga", place: "India", count: "Variable · 0.1–0.3 Hz" },
  { id: "BRE-04", name: "Pranayama", place: "India", count: "Cycle 4-7-8" },
  { id: "BRE-05", name: "Sudarshan", place: "India", count: "3 tempo cycle" },
  { id: "BRE-06", name: "Box Breath", place: "Modern · Glob.", count: "4-4-4-4" },
  { id: "BRE-07", name: "Tummo", place: "Tibet", count: "Inner heat · slow" },
  { id: "BRE-08", name: "Qigong", place: "China", count: "Variable" },
  { id: "BRE-09", name: "Buteyko", place: "Russia", count: "Reduced volume" }];


  return (
    <div className="soma grain" style={{
      width: "100%", height: "100%",
      background: "var(--paper)", padding: "44px 44px 32px 44px",
      display: "flex", flexDirection: "column",
      position: "relative"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--bronze)", letterSpacing: "0.2em" }}>SOMA EARTH · PLATE III</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.2em", textAlign: "right" }}>
          OBSERVATORY OF BREATH<br />2026
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 36, alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 className="serif" style={{ fontSize: 72, lineHeight: 0.95, margin: 0, letterSpacing: "-0.02em" }}>
            Global Breath<br />Cultures.
          </h1>
        </div>
        <div className="serif" style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6, fontStyle: "italic" }}>
          Nine ways of arranging the same air. Every civilization has invented a calendar for the lungs — these are some of theirs.
        </div>
      </div>

      <div className="hr" style={{ marginBottom: 24 }} />

      {/* Grid of rings */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(3, 1fr)", gap: 0 }}>
        {rings.map((r, i) => {
          const col = i % 3,row = Math.floor(i / 3);
          return (
            <div key={r.id} style={{
              padding: 18,
              borderRight: col === 2 ? "none" : "1px solid var(--rule-soft)",
              borderBottom: row === 2 ? "none" : "1px solid var(--rule-soft)",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              gap: 12
            }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.18em" }}>{r.id}</div>
              <div style={{ display: "flex", justifyContent: "center", color: "var(--ink-2)" }}>
                <GlyphRings size={120} count={3 + i % 4} stroke="var(--ink-2)" />
              </div>
              <div>
                <div className="serif" style={{ fontSize: 24, lineHeight: 1, letterSpacing: "-0.012em" }}>{r.name}</div>
                <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 6 }}>
                  {r.place.toUpperCase()} · {r.count.toUpperCase()}
                </div>
              </div>
            </div>);

        })}
      </div>

      <div className="hr" style={{ marginTop: 18, marginBottom: 10 }} />
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.2em" }}>
        <span>◌ NINE CIVILIZATIONS OF AIR</span>
        <span>VITALITY ARCHIVE · OPEN ACCESS</span>
        <span>SOMA EARTH · 2026</span>
      </div>
    </div>);

}

window.PosterWorld = PosterWorld;
window.PosterGlyphs = PosterGlyphs;
window.PosterBreath = PosterBreath;