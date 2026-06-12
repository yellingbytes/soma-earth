// system.jsx — Brand system reference cards (Type, Color, Symbols, Variants)

function TypeCard() {
  return (
    <div className="soma grain" style={{ width: "100%", height: "100%", background: "var(--paper)", padding: 36, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <div className="tag tag-bronze">◌ Reference 01</div>
          <h2 className="serif" style={{ fontSize: 42, margin: "8px 0 0 0", letterSpacing: "-0.012em" }}>Three voices, one archive.</h2>
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>TYPOGRAPHY</div>
      </div>

      <div className="hr"/>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, flex: 1 }}>
        {/* Serif */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="tag">Editorial · Source Serif 4</div>
          <div className="serif" style={{ fontSize: 84, lineHeight: 0.9, letterSpacing: "-0.02em" }}>Aa</div>
          <div className="serif" style={{ fontSize: 22, lineHeight: 1.15 }}>
            The body keeps a calendar older than the one in the wall.
          </div>
          <div className="serif" style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.5, fontStyle: "italic" }}>
            A transitional serif chosen for warmth and authority. Headings, themes, poster titles, quotations.
          </div>
          <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.14em", marginTop: "auto" }}>
            REG · ITALIC · MED · 380 / 400 / 500
          </div>
        </div>
        {/* Sans */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, borderLeft: "1px solid var(--rule-soft)", borderRight: "1px solid var(--rule-soft)", padding: "0 24px" }}>
          <div className="tag">Interface · IBM Plex Sans</div>
          <div style={{ fontSize: 84, lineHeight: 0.9, fontFamily: "var(--sans)", letterSpacing: "-0.02em" }}>Aa</div>
          <div style={{ fontSize: 22, lineHeight: 1.2, fontFamily: "var(--sans)" }}>
            Begin · Wander the atlas · Open entry · Settle into the breath.
          </div>
          <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.5, fontFamily: "var(--sans)" }}>
            A humanist sans for navigation and readable interface text. Quiet by design.
          </div>
          <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.14em", marginTop: "auto" }}>
            LIGHT · REG · MED · 300 / 400 / 500
          </div>
        </div>
        {/* Mono */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="tag">Archive · IBM Plex Mono</div>
          <div className="mono" style={{ fontSize: 84, lineHeight: 0.9, letterSpacing: "-0.02em" }}>Aa</div>
          <div className="mono" style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.04em" }}>
            BRE-01 · TAI CHI · CN · 12C<br/>
            RHY-02 · ESKISTA · ET<br/>
            RIT-04 · HAKA · NZ
          </div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.55, letterSpacing: "0.02em" }}>
            Classification IDs · metadata · coordinates · field notes.
          </div>
          <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.14em", marginTop: "auto" }}>
            REG · ITALIC · MED
          </div>
        </div>
      </div>

      <div className="hr"/>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em", display: "flex", justifyContent: "space-between" }}>
        <span>SCIENTIFIC + EDITORIAL + MUSEUM ARCHIVE</span>
        <span>SOMA / TYPE · v0.4</span>
      </div>
    </div>
  );
}

function ColorCard({ paletteClass, name, idx }) {
  const swatches = [
    ["paper",     "PAPER",       "Parchment / base"],
    ["mineral",   "MINERAL",     "Hairline & ground"],
    ["ink",       "INK",         "Charcoal / text"],
    ["ink-2",     "INK-02",      "Secondary"],
    ["rule",      "RULE",        "Hairlines"],
    ["bronze",    "BRONZE",      "Primary accent"],
    ["copper",    "COPPER",      "Warm accent"],
    ["amber",     "AMBER",       "Faded accent"],
    ["mineral-blue","MINER. BLUE", "Cool accent"],
    ["earth-green","EARTH GREEN","Living accent"],
    ["weathered", "WEATHERED",   "Sacred accent"],
    ["stone",     "STONE",       "Quiet accent"],
  ];
  return (
    <div className={`soma grain ${paletteClass || ""}`} style={{
      width: "100%", height: "100%", background: "var(--paper)",
      padding: 30, display: "flex", flexDirection: "column", gap: 18,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <div className="tag tag-bronze">◌ Palette · 0{idx}</div>
          <h2 className="serif" style={{ fontSize: 36, margin: "8px 0 0 0", letterSpacing: "-0.012em" }}>{name}</h2>
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>COLOR · {idx}/3</div>
      </div>

      <div className="hr"/>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridAutoRows: "1fr", gap: 10, flex: 1 }}>
        {swatches.map(([token, label, desc]) => (
          <div key={token} style={{ display: "flex", flexDirection: "column", border: "1px solid var(--rule-soft)", overflow: "hidden" }}>
            <div style={{ background: `var(--${token})`, height: 60 }}/>
            <div style={{ padding: "8px 10px", background: "var(--mineral)" }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink)", letterSpacing: "0.12em" }}>{label}</div>
              <div className="mono" style={{ fontSize: 8.5, color: "var(--ink-3)", letterSpacing: "0.08em", marginTop: 2 }}>{desc.toUpperCase()}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hr"/>
      <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.18em", display: "flex", justifyContent: "space-between" }}>
        <span>{name.toUpperCase()} · AGED YET FUTURISTIC</span>
        <span>SOMA / COLOR · v0.4</span>
      </div>
    </div>
  );
}

function SymbolCard() {
  const families = Object.entries(FAMILIES);
  return (
    <div className="soma grain" style={{ width: "100%", height: "100%", background: "var(--paper)", padding: 30, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <div className="tag tag-bronze">◌ Reference 03</div>
          <h2 className="serif" style={{ fontSize: 36, margin: "8px 0 0 0", letterSpacing: "-0.012em" }}>The motion vocabulary.</h2>
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>SYMBOLS</div>
      </div>
      <div className="hr"/>

      {/* family glyphs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0 }}>
        {families.slice(0, 10).map(([k, v], i) => (
          <div key={k} style={{
            display: "flex", flexDirection: "column",
            padding: "16px 14px", gap: 10,
            borderRight: (i+1) % 5 === 0 ? "none" : "1px solid var(--rule-soft)",
            borderBottom: i < 5 ? "1px solid var(--rule-soft)" : "none",
          }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 42, color: v.color, lineHeight: 1 }}>{v.glyph}</div>
            <div>
              <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.16em" }}>{k}</div>
              <div className="serif" style={{ fontSize: 18, marginTop: 2 }}>{v.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hr"/>

      {/* derived glyphs — drawn */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, alignItems: "center" }}>
        {[
          ["BREATH RING",  <GlyphRings size={80} count={4} stroke="var(--ink-2)" />],
          ["FLOW LINE",    <GlyphFlow size={120} stroke="var(--ink-2)" />],
          ["PULSE GRID",   <GlyphPulse size={120} stroke="var(--ink-2)" />],
          ["TRANCE WHIRL", <GlyphWhirl size={100} stroke="var(--ink-2)" />],
          ["COMPASS",      <GlyphCompass size={80} stroke="var(--ink-2)" />],
        ].map(([label, g], i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>{g}</div>
            <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.16em" }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="hr"/>
      <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.18em", display: "flex", justifyContent: "space-between" }}>
        <span>UNICODE-ASSEMBLED + HAND-DRAWN · GLYPHS BECOME LANGUAGE</span>
        <span>SOMA / SYMBOLS · v0.4</span>
      </div>
    </div>
  );
}

/* Atlas variants — constellation / cartographic / glyph grid */
function AtlasVariant({ kind, mapStyle = "light" }) {
  if (kind === "constellation") {
    return (
      <div className="soma grain palette-charcoal" style={{ width: "100%", height: "100%", background: "var(--paper)", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 22px", display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rule)" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.2em" }}>◌ ATLAS · CONSTELLATION VIEW</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>NIGHT EDITION</div>
        </div>
        <div style={{ flex: 1, position: "relative", background: "var(--paper)" }}>
          <svg viewBox="0 0 800 400" style={{ width: "100%", height: "100%" }}>
            {/* star field */}
            {Array.from({length: 80}).map((_, i) => {
              const x = (i * 137) % 800, y = (i * 71) % 400, r = (i % 3 === 0) ? 0.9 : 0.5;
              return <circle key={i} cx={x} cy={y} r={r} fill="var(--ink-2)" opacity={0.5}/>;
            })}
            {/* constellation lines */}
            <g stroke="var(--bronze)" strokeWidth="0.5" fill="none" opacity="0.7">
              <line x1="160" y1="120" x2="240" y2="160"/>
              <line x1="240" y1="160" x2="340" y2="130"/>
              <line x1="340" y1="130" x2="380" y2="200"/>
              <line x1="380" y1="200" x2="460" y2="240"/>
              <line x1="460" y1="240" x2="540" y2="200"/>
              <line x1="540" y1="200" x2="620" y2="260"/>
              <line x1="240" y1="160" x2="220" y2="260"/>
            </g>
            {/* nodes */}
            {[
              [160, 120, "BRE-01", "Tai Chi"],
              [240, 160, "RHY-01", "Radio Taisō"],
              [340, 130, "BRE-03", "Yoga"],
              [380, 200, "RIT-01", "Sufi Whirl"],
              [460, 240, "RHY-02", "Eskista"],
              [540, 200, "MOB-02", "Swedish Gymn"],
              [620, 260, "FLO-01", "Capoeira"],
              [220, 260, "RIT-04", "Haka"],
            ].map(([x, y, id, name]) => (
              <g key={id} transform={`translate(${x} ${y})`}>
                <circle r="3" fill="var(--bronze)"/>
                <circle r="9" fill="none" stroke="var(--bronze)" strokeWidth="0.4" opacity="0.6"/>
                <text x="9" y="-5" fontFamily="var(--mono)" fontSize="7" fill="var(--ink-3)" letterSpacing="1.4">{id}</text>
                <text x="9" y="5" fontFamily="var(--serif)" fontSize="11" fill="var(--ink)">{name}</text>
              </g>
            ))}
          </svg>
        </div>
        <div style={{ padding: "10px 22px", borderTop: "1px solid var(--rule)" }} className="mono">
          <span style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-3)" }}>CIVILIZATIONS AS CONSTELLATIONS · LINEAGE LINES VISIBLE</span>
        </div>
      </div>
    );
  }
  if (kind === "glyph") {
    return (
      <div className="soma grain" style={{ width: "100%", height: "100%", background: "var(--paper)", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 22px", display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rule)" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.2em" }}>◌ ATLAS · GLYPH GRID VIEW</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>TRANSIT EDITION</div>
        </div>
        <div style={{ flex: 1, padding: 24, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gridTemplateRows: "repeat(4, 1fr)", gap: 1, background: "var(--rule-soft)" }}>
          {ARCHIVE.concat(ARCHIVE.slice(0, 11)).slice(0, 24).map((row, i) => {
            const fam = FAMILIES[row.practice];
            return (
              <div key={i} style={{ background: "var(--mineral)", padding: 12, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div className="mono" style={{ fontSize: 9, color: "var(--bronze)", letterSpacing: "0.14em" }}>{row.id}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 32, color: fam.color, alignSelf: "center" }}>{fam.glyph}</div>
                <div className="serif" style={{ fontSize: 11, lineHeight: 1.1 }}>{row.name}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "10px 22px", borderTop: "1px solid var(--rule)" }} className="mono">
          <span style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-3)" }}>EVERY PRACTICE A TILE · GLYPHS AS NAVIGATION</span>
        </div>
      </div>
    );
  }
  // cartographic — uses AtlasMap
  return (
    <div className="soma grain" style={{ width: "100%", height: "100%", background: "var(--paper)", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 22px", display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rule)" }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.2em" }}>◌ ATLAS · CARTOGRAPHIC VIEW</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.16em" }}>DAY EDITION</div>
      </div>
      <div style={{ flex: 1, padding: 0, background: "var(--mineral)", position: "relative" }}>
        <RealMap style={mapStyle} showLabels={true} showTrajectories={false} zoom={1.4} center={[20, 18]} minimal />
      </div>
      <div style={{ padding: "10px 22px", borderTop: "1px solid var(--rule)" }} className="mono">
        <span style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--ink-3)" }}>ETHNOGRAPHIC PLATE · COASTLINES TRACED BY HAND</span>
      </div>
    </div>
  );
}

window.TypeCard = TypeCard;
window.ColorCard = ColorCard;
window.SymbolCard = SymbolCard;
window.AtlasVariant = AtlasVariant;
