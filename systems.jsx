// systems.jsx — Searchable archive of global wellness practices

function SystemsScreen() {
  const filters = ["Breath", "Rhythm", "Flow", "Ritual", "Mobility", "Grounding", "Balance", "Collective", "Healing", "Endurance"];

  return (
    <div className="soma grain" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--paper)" }}>
      <Chrome active="Systems" />

      {/* Heading band */}
      <div style={{ padding: "26px 28px 18px 28px", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: 18, borderBottom: "1px solid var(--rule)" }}>
        <div>
          <div className="tag tag-bronze">◌ Vol. IV · Catalogue</div>
          <h2 className="serif" style={{ fontSize: 44, lineHeight: 1, margin: "10px 0 0 0", letterSpacing: "-0.012em" }}>
            Systems of the body, classified.
          </h2>
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em", textAlign: "right", lineHeight: 1.8 }}>
          138 ENTRIES · 47 CULTURES · 6 CONTINENTS<br/>
          REVISED 2026.05 · FIELD EDITION 04
        </div>
      </div>

      {/* Filter rail + grid */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "230px 1fr", borderBottom: "1px solid var(--rule)", minHeight: 0 }}>

        {/* Filters */}
        <div style={{ padding: "22px 20px", borderRight: "1px solid var(--rule)", display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <div className="tag" style={{ marginBottom: 10 }}>Search</div>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--rule)", padding: "8px 10px", background: "var(--mineral)" }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--bronze)", marginRight: 6 }}>⌇</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.1em" }}>"breath_"</span>
              <span style={{ marginLeft: 4, width: 1, height: 11, background: "var(--ink-2)", animation: "soma-blink 1.2s steps(1) infinite" }}/>
            </div>
          </div>

          <div>
            <div className="tag" style={{ marginBottom: 10 }}>Filter by mechanism</div>
            <div style={{ display: "grid", gap: 6 }}>
              {filters.map((f, i) => (
                <label key={f} className="mono" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: i < 4 ? "var(--ink)" : "var(--ink-3)" }}>
                  <span style={{ width: 9, height: 9, border: "1px solid var(--ink-2)", background: i < 4 ? "var(--ink)" : "transparent" }}/>
                  {f}
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="tag" style={{ marginBottom: 10 }}>By continent</div>
            <div style={{ display: "grid", gap: 4, fontSize: 11 }} className="mono">
              {["East Asia · 12", "South Asia · 9", "Africa · 18", "Europe · 14", "Americas · 21", "Oceania · 6", "West Asia · 4"].map(s => (
                <div key={s} style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)", letterSpacing: "0.12em" }}>
                  <span>{s.split(" · ")[0]}</span><span style={{ color: "var(--ink-3)" }}>{s.split(" · ")[1]}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <div className="hr-dot" style={{ marginBottom: 10 }}/>
            <div className="tag">Sort · alphabetical</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 4 }}>A → Z · BY CULTURE</div>
          </div>
        </div>

        {/* Grid */}
        <div style={{ overflow: "hidden" }}>
          {/* table head */}
          <div className="mono" style={{
            display: "grid",
            gridTemplateColumns: "78px 1.4fr 1.1fr 1.4fr 90px 70px",
            fontSize: 9.5, letterSpacing: "0.16em",
            color: "var(--ink-3)",
            padding: "10px 18px", borderBottom: "1px solid var(--rule)",
            background: "var(--mineral)",
          }}>
            <span>ID</span><span>PRACTICE</span><span>REGION</span><span>MECHANISM</span><span>EST.</span><span style={{ textAlign: "right" }}>↳</span>
          </div>
          {/* rows */}
          <div style={{ height: "calc(100% - 32px)", overflow: "hidden" }}>
            {ARCHIVE.map((row, i) => {
              const fam = FAMILIES[row.practice];
              const isHi = i === 0; // Tai Chi spotlight
              return (
                <div key={row.id} style={{
                  display: "grid",
                  gridTemplateColumns: "78px 1.4fr 1.1fr 1.4fr 90px 70px",
                  alignItems: "center",
                  padding: "13px 18px",
                  borderBottom: "1px solid var(--rule-soft)",
                  background: isHi ? "var(--mineral)" : "transparent",
                  position: "relative",
                }}>
                  {isHi && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "var(--bronze)" }}/>}
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--bronze)", letterSpacing: "0.16em" }}>{row.id}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: fam.color, fontFamily: "var(--mono)", fontSize: 14 }}>{fam.glyph}</span>
                    <span className="serif" style={{ fontSize: 18 }}>{row.name}</span>
                  </span>
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-2)", letterSpacing: "0.1em" }}>{row.region.toUpperCase()}</span>
                  <span className="serif" style={{ fontSize: 13, color: "var(--ink-2)", fontStyle: "italic" }}>{row.mechanism}</span>
                  <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.12em" }}>{row.year.toUpperCase()}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textAlign: "right", letterSpacing: "0.1em" }}>→</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <MetaStrip
        left="◌ CATALOGUE · 138 PRINCIPAL ENTRIES"
        mid="CROSS-REFERENCED BY ANCESTRY, BREATH, AND TEMPO"
        right="EDITION 04 · 2026"
      />

      <style>{`
        @keyframes soma-blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
      `}</style>
    </div>
  );
}

window.SystemsScreen = SystemsScreen;
