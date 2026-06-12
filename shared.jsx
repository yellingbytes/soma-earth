// shared.jsx — symbols, placeholders, archive data, glyph compositions

const ARCHIVE = [
  { id: "BRE-01", name: "Tai Chi",                    region: "China",              continent: "East Asia",  mechanism: "breath + flow",            year: "c. 12th C." , practice: "BRE", coords: [34.70,  113.00] },
  { id: "BRE-02", name: "Baduanjin",                  region: "China",              continent: "East Asia",  mechanism: "breath + mobility",        year: "c. 12th C." , practice: "BRE", coords: [34.50,  110.50] },
  { id: "RHY-01", name: "Radio Taisō",                region: "Japan",              continent: "East Asia",  mechanism: "rhythm + synchronization", year: "1928",        practice: "RHY", coords: [35.68,  139.76] },
  { id: "BRE-03", name: "Yoga",                       region: "India",              continent: "South Asia", mechanism: "breath + ritual",          year: "c. 5th C. BCE", practice: "BRE", coords: [25.32,   83.00] },
  { id: "MOB-01", name: "Ruesi Dat Ton",              region: "Thailand",           continent: "South Asia", mechanism: "healing mobility",         year: "c. 17th C." , practice: "MOB", coords: [13.74,  100.49] },
  { id: "RHY-02", name: "Eskista",                    region: "Ethiopia",           continent: "Africa",     mechanism: "shoulder rhythm",          year: "ancestral",   practice: "RHY", coords: [ 9.03,   38.74] },
  { id: "GRO-01", name: "Maasai Adumu",               region: "Kenya / Tanzania",   continent: "Africa",     mechanism: "grounding + endurance",    year: "ancestral",   practice: "GRO", coords: [-1.40,   35.00] },
  { id: "RHY-03", name: "West African Drum Movement", region: "West Africa",        continent: "Africa",     mechanism: "collective rhythm",        year: "ancestral",   practice: "RHY", coords: [12.65,   -8.00] },
  { id: "FLO-01", name: "Capoeira",                   region: "Brazil",             continent: "Americas",   mechanism: "combat flow",              year: "16th C.",     practice: "FLO", coords: [-12.97, -38.51] },
  { id: "MOB-02", name: "Swedish Gymnastics",         region: "Sweden",             continent: "Europe",     mechanism: "structural mobility",      year: "1814",        practice: "MOB", coords: [59.33,   18.07] },
  { id: "GRO-02", name: "Nordic Walking",             region: "Finland",            continent: "Europe",     mechanism: "grounded endurance",       year: "1966",        practice: "GRO", coords: [60.99,   25.66] },
  { id: "RIT-01", name: "Sufi Whirling",              region: "Turkey / Egypt",     continent: "West Asia",  mechanism: "trance rotation",          year: "13th C.",     practice: "RIT", coords: [37.87,   32.49] },
  { id: "RIT-04", name: "Haka",                       region: "Aotearoa",           continent: "Oceania",    mechanism: "collective ritual power",  year: "ancestral",   practice: "RIT", coords: [-40.90, 174.89] },
];

const FAMILIES = {
  BRE: { label: "Breath",     color: "var(--mineral-blue)", glyph: "◌" },
  RHY: { label: "Rhythm",     color: "var(--copper)",        glyph: "⌇" },
  FLO: { label: "Flow",       color: "var(--earth-green)",   glyph: "～" },
  RIT: { label: "Ritual",     color: "var(--weathered)",     glyph: "✺" },
  MOB: { label: "Mobility",   color: "var(--amber)",         glyph: "◎" },
  GRO: { label: "Grounding",  color: "var(--bronze)",        glyph: "▲" },
  COL: { label: "Collective", color: "var(--stone)",         glyph: "◉" },
  HEA: { label: "Healing",    color: "var(--earth-green)",   glyph: "✿" },
  END: { label: "Endurance",  color: "var(--ink-2)",         glyph: "║" },
  BAL: { label: "Balance",    color: "var(--mineral-blue)",  glyph: "◑" },
};

/* Inline SVG: breathing rings */
function GlyphRings({ size = 120, stroke = "currentColor", count = 5 }) {
  const cx = size/2, cy = size/2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {Array.from({length: count}).map((_, i) => {
        const r = (i + 1) * (size / (count * 2 + 2));
        return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth="0.6" opacity={0.45 + i*0.1} />;
      })}
      <circle cx={cx} cy={cy} r="2" fill={stroke} />
    </svg>
  );
}

/* Tai chi trajectory — ink stroke */
function GlyphFlow({ size = 160, stroke = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
      <path d="M20 90 C 40 40, 80 40, 80 80 S 120 120, 140 70"
            stroke={stroke} strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M20 90 C 40 40, 80 40, 80 80 S 120 120, 140 70"
            stroke={stroke} strokeWidth="3.2" strokeLinecap="round" opacity="0.18"/>
      <circle cx="20" cy="90" r="2.4" fill={stroke}/>
      <circle cx="140" cy="70" r="2.4" fill={stroke}/>
      <circle cx="80" cy="80" r="1.6" fill={stroke}/>
    </svg>
  );
}

/* Pulse grid — rhythm */
function GlyphPulse({ size = 160, stroke = "currentColor" }) {
  const cells = 8;
  const step = size / cells;
  const active = [0,2,3,5,6,7];
  return (
    <svg width={size} height={size/3} viewBox={`0 0 ${size} ${size/3}`}>
      {Array.from({length: cells}).map((_, i) => (
        <rect key={i} x={i*step+2} y="6" width={step-4} height={size/3-12}
              fill={active.includes(i) ? stroke : "none"}
              stroke={stroke} strokeWidth="0.6" opacity={active.includes(i)? 1: 0.4}/>
      ))}
    </svg>
  );
}

/* Whirl */
function GlyphWhirl({ size = 140, stroke = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      {[0.2, 0.4, 0.6, 0.8, 1].map((t, i) => (
        <path key={i}
              d={`M 70 70 m -${50*t} 0 a ${50*t} ${50*t} 0 1 0 ${100*t} 0 a ${50*t} ${50*t} 0 1 0 -${100*t} 0`}
              stroke={stroke}
              strokeDasharray={`${4 + i} ${6 + i*2}`}
              strokeWidth="0.6"
              opacity={0.3 + t*0.5}
              transform={`rotate(${i*22} 70 70)`}/>
      ))}
      <circle cx="70" cy="70" r="2" fill={stroke}/>
    </svg>
  );
}

/* Trajectory diagram (for atlas / posters) */
function GlyphTrajectory({ size = 120, stroke = "currentColor", phase = 0 }) {
  return (
    <svg width={size} height={size*0.7} viewBox="0 0 120 84" fill="none">
      <path d={`M5 ${42 + Math.sin(phase)*10}
                C 30 ${20 + Math.cos(phase)*8}, 50 ${68 - Math.sin(phase)*10}, 70 40
                S 100 ${30+phase*4}, 115 ${44 - phase*2}`}
            stroke={stroke} strokeWidth="0.7"/>
      <circle cx="5" cy={42 + Math.sin(phase)*10} r="1.8" fill={stroke}/>
      <circle cx="115" cy={44 - phase*2} r="1.8" fill={stroke}/>
    </svg>
  );
}

/* Compass / observatory */
function GlyphCompass({ size = 100, stroke = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="46" stroke={stroke} strokeWidth="0.6"/>
      <circle cx="50" cy="50" r="32" stroke={stroke} strokeWidth="0.4" strokeDasharray="2 3"/>
      <circle cx="50" cy="50" r="18" stroke={stroke} strokeWidth="0.5"/>
      <line x1="50" y1="4" x2="50" y2="96" stroke={stroke} strokeWidth="0.5"/>
      <line x1="4" y1="50" x2="96" y2="50" stroke={stroke} strokeWidth="0.5"/>
      <line x1="17" y1="17" x2="83" y2="83" stroke={stroke} strokeWidth="0.3" opacity="0.6"/>
      <line x1="83" y1="17" x2="17" y2="83" stroke={stroke} strokeWidth="0.3" opacity="0.6"/>
      <circle cx="50" cy="50" r="2" fill={stroke}/>
      <text x="50" y="3" textAnchor="middle" fontSize="6" fill={stroke} fontFamily="var(--mono)" dy="3.5">N</text>
    </svg>
  );
}

/* Placeholder image */
function Placeholder({ label, ratio = "16/9", style }) {
  return (
    <div className="placeholder" style={{ aspectRatio: ratio, width: "100%", ...style }}>
      <span className="ph-label">{label}</span>
    </div>
  );
}

/* Tiny coordinate caption */
function Caption({ children }) {
  return <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.14em", textTransform: "uppercase" }}>{children}</div>;
}

/* Chrome (top nav) */
function Chrome({ active = "Home" }) {
  const tabs = ["Home", "Atlas", "Systems", "Practice"];
  return (
    <div className="chrome">
      <div className="brandmark">
        <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="0.7"/><circle cx="7" cy="7" r="2.4" fill="currentColor"/></svg>
        <span>Soma Earth · The Vitality Archive</span>
      </div>
      <nav>
        {tabs.map(t => <a key={t} className={active === t ? "is-active" : ""}>{t}</a>)}
      </nav>
      <div style={{ display: "flex", gap: 18 }}>
        <span>EN · FR · JP</span>
        <span>FIELD ED. 04</span>
        <span>◌</span>
      </div>
    </div>
  );
}

/* Bottom strip */
function MetaStrip({ left = "VITALITY ARCHIVE · OPEN ACCESS", mid = "EST. 2024 · CIRCULATING FIELD INDEX", right = "47.6062°N / 122.3321°W" }) {
  return (
    <div className="metastrip">
      <span>{left}</span>
      <span>{mid}</span>
      <span>{right}</span>
    </div>
  );
}

Object.assign(window, {
  ARCHIVE, FAMILIES,
  GlyphRings, GlyphFlow, GlyphPulse, GlyphWhirl, GlyphTrajectory, GlyphCompass,
  Placeholder, Caption, Chrome, MetaStrip,
});
