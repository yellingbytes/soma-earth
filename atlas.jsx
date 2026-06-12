// atlas.jsx — Ethnographic flat-projection world map

/* Simplified continental outlines — traced, slightly imperfect.
   Coordinates are projected to a 1280×520 plate.
   Not a literal world map; an editorial cartographic sketch. */

const CONTINENTS = [
  // North America
  "M 110 110 L 200 100 L 250 120 L 290 160 L 285 200 L 250 240 L 220 260 L 195 280 L 175 290 L 158 296 L 142 282 L 122 250 L 95 220 L 80 180 L 92 140 Z",
  // South America
  "M 240 320 L 280 310 L 305 340 L 310 380 L 290 430 L 260 470 L 240 480 L 225 460 L 215 420 L 220 380 L 230 350 Z",
  // Europe
  "M 580 130 L 660 120 L 700 140 L 700 175 L 670 195 L 630 200 L 600 195 L 580 175 L 575 150 Z",
  // Africa
  "M 600 220 L 680 215 L 720 250 L 730 310 L 715 360 L 690 410 L 660 440 L 625 445 L 605 420 L 590 380 L 580 330 L 585 270 Z",
  // West/Middle Asia
  "M 710 145 L 790 140 L 830 170 L 825 210 L 800 235 L 760 240 L 730 225 L 715 200 Z",
  // South Asia
  "M 850 200 L 905 195 L 925 225 L 920 260 L 895 290 L 875 290 L 855 270 L 845 235 Z",
  // East Asia
  "M 905 130 L 1010 125 L 1050 155 L 1060 200 L 1030 230 L 985 230 L 945 215 L 920 195 L 910 165 Z",
  // SE Asia / Indonesia
  "M 1000 260 L 1060 270 L 1080 290 L 1075 310 L 1040 320 L 1010 315 L 990 295 Z",
  // Oceania / Australia
  "M 1060 360 L 1140 355 L 1180 380 L 1175 415 L 1140 430 L 1090 425 L 1065 405 Z",
  // Aotearoa / NZ
  "M 1200 440 L 1218 438 L 1228 450 L 1224 472 L 1208 475 L 1198 460 Z",
];

const NODES = [
  // { id, x, y, name, fam }
  { id: "BRE-01", x: 990,  y: 200, name: "Tai Chi",                 fam: "BRE", region: "CN" },
  { id: "BRE-02", x: 970,  y: 175, name: "Baduanjin",               fam: "BRE", region: "CN" },
  { id: "RHY-01", x: 1050, y: 195, name: "Radio Taisō",             fam: "RHY", region: "JP" },
  { id: "BRE-03", x: 890,  y: 240, name: "Yoga",                    fam: "BRE", region: "IN" },
  { id: "MOB-01", x: 945,  y: 265, name: "Ruesi Dat Ton",           fam: "MOB", region: "TH" },
  { id: "RHY-02", x: 680,  y: 305, name: "Eskista",                 fam: "RHY", region: "ET" },
  { id: "GRO-01", x: 695,  y: 340, name: "Maasai Adumu",            fam: "GRO", region: "KE" },
  { id: "RHY-03", x: 605,  y: 285, name: "W. African Drum",         fam: "RHY", region: "AF" },
  { id: "FLO-01", x: 275,  y: 395, name: "Capoeira",                fam: "FLO", region: "BR" },
  { id: "MOB-02", x: 635,  y: 140, name: "Swedish Gymn.",           fam: "MOB", region: "SE" },
  { id: "GRO-02", x: 645,  y: 158, name: "Nordic Walking",          fam: "GRO", region: "FI" },
  { id: "RIT-01", x: 720,  y: 195, name: "Sufi Whirling",           fam: "RIT", region: "TR" },
  { id: "RIT-04", x: 1210, y: 458, name: "Haka",                    fam: "RIT", region: "NZ" },
];

function AtlasMap({ highlight = null }) {
  return (
    <svg viewBox="0 0 1280 520" style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <pattern id="latlong" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--rule-soft)" strokeWidth="0.3" opacity="0.6"/>
        </pattern>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--rule)" strokeWidth="0.3" opacity="0.4"/>
        </pattern>
      </defs>

      {/* Lat-long grid */}
      <rect x="0" y="0" width="1280" height="520" fill="url(#latlong)"/>

      {/* Equator + tropics */}
      <line x1="0" y1="320" x2="1280" y2="320" stroke="var(--rule)" strokeWidth="0.5" strokeDasharray="2 3"/>
      <line x1="0" y1="240" x2="1280" y2="240" stroke="var(--rule-soft)" strokeWidth="0.3" strokeDasharray="1 4"/>
      <line x1="0" y1="400" x2="1280" y2="400" stroke="var(--rule-soft)" strokeWidth="0.3" strokeDasharray="1 4"/>

      {/* Labels */}
      <text x="6" y="316" fontFamily="var(--mono)" fontSize="8" fill="var(--ink-3)" letterSpacing="2">EQUATOR · 0°</text>
      <text x="6" y="236" fontFamily="var(--mono)" fontSize="8" fill="var(--ink-3)" letterSpacing="2">TR. CANCER · 23.4°N</text>
      <text x="6" y="396" fontFamily="var(--mono)" fontSize="8" fill="var(--ink-3)" letterSpacing="2">TR. CAPRICORN · 23.4°S</text>

      {/* Continents — traced fills */}
      {CONTINENTS.map((d, i) => (
        <g key={i}>
          <path d={d} fill="var(--paper-2)" stroke="var(--ink-2)" strokeWidth="0.8" />
          <path d={d} fill="url(#hatch)" />
        </g>
      ))}

      {/* Trajectory between Tai Chi (BRE-01) and Radio Taisō (RHY-01) — sample link */}
      <path d="M 990 200 Q 1020 170 1050 195" stroke="var(--bronze)" strokeWidth="0.6" fill="none" strokeDasharray="2 2"/>

      {/* Nodes */}
      {NODES.map(n => {
        const fam = FAMILIES[n.fam];
        const isHi = highlight === n.id;
        return (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <circle r={isHi ? 11 : 8} fill="none" stroke={fam.color} strokeWidth="0.6" opacity="0.6"/>
            <circle r={isHi ? 5 : 3} fill={fam.color}/>
            {isHi && <circle r="14" fill="none" stroke={fam.color} strokeWidth="0.4" strokeDasharray="1 2"/>}
            <text x="10" y="-6" fontFamily="var(--mono)" fontSize="7" fill="var(--ink-2)" letterSpacing="1.4">{n.id}</text>
            <text x="10" y="3"  fontFamily="var(--serif)" fontSize="11" fill="var(--ink)" >{n.name}</text>
          </g>
        );
      })}

      {/* Cartographer's mark */}
      <g transform="translate(1180 30)">
        <circle r="14" fill="none" stroke="var(--ink-2)" strokeWidth="0.6"/>
        <line x1="0" y1="-14" x2="0" y2="14" stroke="var(--ink-2)" strokeWidth="0.4"/>
        <line x1="-14" y1="0" x2="14" y2="0" stroke="var(--ink-2)" strokeWidth="0.4"/>
        <text x="0" y="-18" textAnchor="middle" fontFamily="var(--mono)" fontSize="6" fill="var(--ink-2)" letterSpacing="1.5">N</text>
      </g>

      {/* Scale */}
      <g transform="translate(40 490)">
        <line x1="0" y1="0" x2="160" y2="0" stroke="var(--ink-2)" strokeWidth="0.6"/>
        <line x1="0" y1="-3" x2="0" y2="3" stroke="var(--ink-2)" strokeWidth="0.6"/>
        <line x1="80" y1="-3" x2="80" y2="3" stroke="var(--ink-2)" strokeWidth="0.6"/>
        <line x1="160" y1="-3" x2="160" y2="3" stroke="var(--ink-2)" strokeWidth="0.6"/>
        <text x="0"   y="14" fontFamily="var(--mono)" fontSize="7" fill="var(--ink-2)" letterSpacing="1.4">0</text>
        <text x="80"  y="14" textAnchor="middle" fontFamily="var(--mono)" fontSize="7" fill="var(--ink-2)" letterSpacing="1.4">2500 KM</text>
        <text x="160" y="14" textAnchor="end" fontFamily="var(--mono)" fontSize="7" fill="var(--ink-2)" letterSpacing="1.4">5000</text>
      </g>
    </svg>
  );
}

function AtlasScreen({ mapStyle = "light", showLabels = true, showTrajectories = true, paletteClass = "" }) {
  return (
    <div className={`soma grain ${paletteClass}`} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--paper)" }}>
      <Chrome active="Atlas" />

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "220px 1fr 240px", borderBottom: "1px solid var(--rule)" }}>
        {/* Left rail — legend */}
        <div style={{ padding: "22px 20px", borderRight: "1px solid var(--rule)", display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <div className="tag tag-bronze">◌ Plate IV · 02</div>
            <div className="serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 8, color: "var(--ink)" }}>The Vitality Atlas</div>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.16em", marginTop: 6 }}>FLAT EQUIRECTANGULAR · 1:90M</div>
          </div>

          <div>
            <div className="tag" style={{ marginBottom: 10 }}>Family legend</div>
            <div style={{ display: "grid", gap: 7 }}>
              {Object.entries(FAMILIES).slice(0, 7).map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "14px 1fr 28px", alignItems: "center", gap: 8, fontSize: 11 }}>
                  <span style={{ color: v.color, fontFamily: "var(--mono)" }}>{v.glyph}</span>
                  <span className="serif">{v.label}</span>
                  <span className="mono" style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.14em" }}>{k}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="tag" style={{ marginBottom: 10 }}>View</div>
            <div style={{ display: "grid", gap: 6 }}>
              {["Equirectangular", "Mercator", "Polar", "Constellation"].map((v, i) => (
                <label key={v} className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: i===0 ? "var(--ink)" : "var(--ink-3)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", border: "1px solid var(--ink-2)", background: i===0 ? "var(--ink)" : "transparent" }}/>
                  {v}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Center — map */}
        <div style={{ position: "relative", background: "var(--mineral)" }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <RealMap style={mapStyle} highlight="BRE-01" showLabels={showLabels} showTrajectories={showTrajectories} zoom={1.6} center={[25, 18]} minimal />
          </div>
          {/* corner marks */}
          <div style={{ position: "absolute", top: 8, left: 8 }} className="mono">
            <div style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.16em" }}>N 60°</div>
          </div>
          <div style={{ position: "absolute", top: 8, right: 8 }} className="mono">
            <div style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.16em" }}>013 / 138 PRACTICES PLOTTED</div>
          </div>
          <div style={{ position: "absolute", bottom: 8, right: 8 }} className="mono">
            <div style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.16em" }}>SCAN: 47.6°N · TILT 23.4°</div>
          </div>
        </div>

        {/* Right rail — focused entry */}
        <div style={{ padding: "22px 18px", borderLeft: "1px solid var(--rule)", display: "flex", flexDirection: "column", gap: 16, background: "var(--mineral)" }}>
          <div>
            <div className="tag tag-bronze">◉ Focused entry</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.16em", marginTop: 12 }}>BRE-01</div>
            <div className="serif" style={{ fontSize: 30, lineHeight: 1, marginTop: 4, color: "var(--ink)" }}>Tai Chi</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.14em", marginTop: 6 }}>太極拳 · CHINA · 12TH C.</div>
          </div>

          <div style={{ color: "var(--ink-2)", display: "flex", justifyContent: "center" }}>
            <GlyphFlow size={180} stroke="var(--ink-2)" />
          </div>

          <div className="serif" style={{ fontSize: 12, lineHeight: 1.55, color: "var(--ink-2)" }}>
            A philosophy made visible. The body traces what the breath has already drawn in the air. To watch is to learn the shape of patience.
          </div>

          <div>
            <div className="hr-soft" style={{ marginBottom: 10 }}/>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 10 }} className="mono">
              <div><div style={{ color: "var(--ink-3)", letterSpacing: "0.14em" }}>FAMILY</div><div style={{ marginTop: 2, color: "var(--ink)" }}>BREATH · FLOW</div></div>
              <div><div style={{ color: "var(--ink-3)", letterSpacing: "0.14em" }}>TEMPO</div><div style={{ marginTop: 2, color: "var(--ink)" }}>30–40 BPM</div></div>
              <div><div style={{ color: "var(--ink-3)", letterSpacing: "0.14em" }}>FORMAT</div><div style={{ marginTop: 2, color: "var(--ink)" }}>SOLO / GROUP</div></div>
              <div><div style={{ color: "var(--ink-3)", letterSpacing: "0.14em" }}>LINEAGE</div><div style={{ marginTop: 2, color: "var(--ink)" }}>YANG, WU, CHEN</div></div>
            </div>
          </div>

          <button className="btn" style={{ marginTop: "auto" }}>↳ Open entry</button>
        </div>
      </div>

      <MetaStrip left="ATLAS · PLATE IV" mid="LAT/LONG 0°·0° · WGS84" right="DRAWN BY HAND · UPDATED MAY 2026" />
    </div>
  );
}

window.AtlasScreen = AtlasScreen;
window.AtlasMap = AtlasMap;
