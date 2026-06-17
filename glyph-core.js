// glyph-core.js — Soma Earth modular mark system (vanilla, no deps)
//
// The system: six PRIMITIVES (one per movement family). Every practice mark
// is a COMPOUND — a primary primitive (the field) sealed inside the archive
// ring, with a secondary primitive (the action) docked in a small module
// port at 4 o'clock. Like chemical notation for the body.
//
// Also exports the minimal vector body figures for the Tai Chi form
// (Pocket-Yoga-style: filled head, thick rounded-stroke limbs, profile view).

(function () {
  // ---------------------------------------------------------------
  // PRIMITIVES — each drawn centered in a 100×100 box, stroke-based
  // ---------------------------------------------------------------
  const PRIM_META = {
    BRE: { label: "Breath",     note: "cyclical · expanding" },
    RHY: { label: "Rhythm",     note: "pulse · repetition" },
    BAL: { label: "Balance",    note: "oscillating · centered" },
    GRO: { label: "Grounding",  note: "rooted · weighted" },
    FLO: { label: "Flow",       note: "continuous · liquid" },
    MOB: { label: "Mobility",   note: "articulated · orbital" },
    END: { label: "Endurance",  note: "sustained · cyclical" },
    POW: { label: "Power",      note: "stored · released" },
    AWA: { label: "Awareness",  note: "focused · attentive" },
    REC: { label: "Recovery",   note: "dispersing · restorative" },
    COL: { label: "Collective", note: "synchronized · shared" },
    RIT: { label: "Ritual",     note: "sacred · radial" },
  };

  function primitiveSVG(fam, { stroke = "currentColor", sw = 1.4 } = {}) {
    switch (fam) {
      case "BRE": return `
        <circle cx="50" cy="50" r="12" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="50" cy="50" r="24" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="0.7"/>
        <circle cx="50" cy="50" r="36" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="0.45"/>
        <circle cx="50" cy="50" r="2.2" fill="${stroke}"/>`;
      case "RHY": {
        const xs = [26, 38, 50, 62, 74];
        const hs = [18, 34, 26, 42, 22];
        return xs.map((x, i) => `
          <line x1="${x}" y1="${50 - hs[i] / 2}" x2="${x}" y2="${50 + hs[i] / 2}"
                stroke="${stroke}" stroke-width="${sw * 1.6}" stroke-linecap="round"/>`).join("");
      }
      case "FLO": return `
        <path class="flo-line" d="M 12 50 C 26 28, 40 72, 54 50 S 80 30, 88 50"
              fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>
        <path d="M 12 50 C 26 28, 40 72, 54 50 S 80 30, 88 50"
              fill="none" stroke="${stroke}" stroke-width="${sw * 3}" stroke-linecap="round" opacity="0.15"/>
        <circle cx="12" cy="50" r="2" fill="${stroke}"/>
        <circle cx="88" cy="50" r="2" fill="${stroke}"/>`;
      case "RIT": {
        let s = `<circle cx="50" cy="50" r="3" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const x1 = 50 + Math.cos(a) * 16, y1 = 50 + Math.sin(a) * 16;
          const x2 = 50 + Math.cos(a) * 36, y2 = 50 + Math.sin(a) * 36;
          s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
                 stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" ${i % 2 ? `opacity="0.5"` : ""}/>`;
        }
        return s;
      }
      case "MOB": {
        let s = `<circle cx="50" cy="50" r="20" fill="none" stroke="${stroke}" stroke-width="${sw}"/><g class="mob-orbit">
                 <circle cx="50" cy="50" r="34" fill="none" stroke="${stroke}" stroke-width="${sw * 0.7}" stroke-dasharray="2 4" opacity="0.6"/>`;
        [[50, 16], [84, 50], [50, 84], [16, 50]].forEach(([x, y]) => {
          s += `<circle cx="${x}" cy="${y}" r="2.6" fill="${stroke}"/>`;
        });
        s += `</g>`;
        return s;
      }
      case "GRO": return `
        <path d="M 50 22 L 76 68 L 24 68 Z" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <line x1="16" y1="78" x2="84" y2="78" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>
        <line x1="28" y1="85" x2="72" y2="85" stroke="${stroke}" stroke-width="${sw * 0.7}" stroke-linecap="round" opacity="0.5"/>`;
      case "BAL": return `
        <line x1="50" y1="48" x2="50" y2="62" stroke="${stroke}" stroke-width="${sw * 0.8}"/>
        <path d="M 50 62 L 38 80 L 62 80 Z" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <g class="bal-beam">
          <line x1="20" y1="48" x2="80" y2="48" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>
          <circle cx="20" cy="48" r="6" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
          <circle cx="80" cy="48" r="6" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
        </g>`;
      case "END": return `
        <circle cx="50" cy="50" r="30" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="0.5"/>
        <circle class="end-runner" cx="50" cy="20" r="3.2" fill="${stroke}"/>`;
      case "POW": return `
        <path d="M 50 80 L 50 70 L 35 63 L 65 51 L 35 39 L 65 27 L 50 20"
          fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="28" y1="86" x2="72" y2="86" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" opacity="0.5"/>`;
      case "AWA": {
        let s = `<circle cx="50" cy="50" r="30" fill="none" stroke="${stroke}" stroke-width="${sw * 0.7}" opacity="0.45"/><g class="awa-iris">`;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const x1 = 50 + Math.cos(a) * 10, y1 = 50 + Math.sin(a) * 10;
          const x2 = 50 + Math.cos(a) * 23, y2 = 50 + Math.sin(a) * 23;
          s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
                 stroke="${stroke}" stroke-width="${sw * 1.4}" stroke-linecap="round"/>`;
        }
        s += `</g><circle class="awa-pupil" cx="50" cy="50" r="3" fill="${stroke}"/>`;
        return s;
      }
      case "REC": return `
        <circle class="rec-ring" cx="50" cy="50" r="7" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
        <circle class="rec-ring" cx="50" cy="50" r="7" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
        <circle class="rec-ring" cx="50" cy="50" r="7" fill="none" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="50" cy="50" r="2.4" fill="${stroke}"/>`;
      case "COL": return `
        <circle cx="50" cy="50" r="32" fill="none" stroke="${stroke}" stroke-width="${sw * 0.6}" stroke-dasharray="1 5" opacity="0.4"/>
        ${[[50, 28], [31, 40], [69, 40], [38, 64], [62, 64]].map(([x, y]) =>
          `<circle class="col-dot" cx="${x}" cy="${y}" r="4" fill="${stroke}"/>`).join("")}`;
      default: return "";
    }
  }

  // Standalone primitive as a full <svg>
  function primitive(fam, { size = 100, stroke = "currentColor", sw = 1.4 } = {}) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${primitiveSVG(fam, { stroke, sw })}</svg>`;
  }

  // ---------------------------------------------------------------
  // COMPOUND MARK — primary field + secondary action module
  // ---------------------------------------------------------------
  function compound(primary, secondary, {
    size = 120, stroke = "currentColor", accent = stroke, seal = true, sw = 1.4,
  } = {}) {
    const sws = Math.max(0.7, sw * 0.5);   // seal ring scales with sw for small sizes
    const sealRing = seal ? `
      <circle cx="60" cy="60" r="56" fill="none" stroke="${stroke}" stroke-width="${sws}" opacity="0.55"/>
      <circle cx="60" cy="60" r="51" fill="none" stroke="${stroke}" stroke-width="${sws * 0.7}" stroke-dasharray="1 3" opacity="0.4"/>` : "";
    // primary scaled 0.78, centered in 120 box
    const prim = `<g transform="translate(60 60) scale(0.78) translate(-50 -50)">${primitiveSVG(primary, { stroke, sw })}</g>`;
    // module port at 4-5 o'clock
    const port = secondary ? `
      <circle cx="98" cy="94" r="17" fill="var(--paper, #ebe3d0)" stroke="${accent}" stroke-width="${Math.max(0.9, sw * 0.65)}"/>
      <g transform="translate(98 94) scale(0.26) translate(-50 -50)">${primitiveSVG(secondary, { stroke: accent, sw: sw * 2.4 })}</g>` : "";
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" overflow="visible">${sealRing}${prim}${port}</svg>`;
  }

  // Composition registry — primary = field, secondary = action
  const GLYPH_ARCHIVE = [
    { id: "BRE-01", name: "Tai Chi",            zh: "太極拳", region: "China",            primary: "BRE", secondary: "FLO", mechanism: "breath + flow" },
    { id: "BRE-02", name: "Baduanjin",          zh: "八段錦", region: "China",            primary: "BRE", secondary: "MOB", mechanism: "breath + mobility" },
    { id: "RHY-01", name: "Radio Taisō",        zh: "ラジオ体操", region: "Japan",        primary: "RHY", secondary: "MOB", mechanism: "rhythm + sync" },
    { id: "BRE-03", name: "Yoga",               zh: "योग",    region: "India",            primary: "BRE", secondary: "RIT", mechanism: "breath + ritual" },
    { id: "MOB-01", name: "Ruesi Dat Ton",      zh: "ฤๅษีดัดตน", region: "Thailand",     primary: "MOB", secondary: "BRE", mechanism: "healing mobility" },
    { id: "RHY-02", name: "Eskista",            zh: "እስክስታ",  region: "Ethiopia",        primary: "RHY", secondary: "FLO", mechanism: "shoulder rhythm" },
    { id: "GRO-01", name: "Maasai Adumu",       zh: "",       region: "Kenya / Tanzania", primary: "GRO", secondary: "RHY", mechanism: "grounding + endurance" },
    { id: "RHY-03", name: "W. African Drum",    zh: "",       region: "West Africa",      primary: "RHY", secondary: "RIT", mechanism: "collective rhythm" },
    { id: "FLO-01", name: "Capoeira",           zh: "",       region: "Brazil",           primary: "FLO", secondary: "RHY", mechanism: "combat flow" },
    { id: "MOB-02", name: "Swedish Gymnastics", zh: "",       region: "Sweden",           primary: "MOB", secondary: "GRO", mechanism: "structural mobility" },
    { id: "GRO-02", name: "Nordic Walking",     zh: "",       region: "Finland",          primary: "GRO", secondary: "FLO", mechanism: "grounded endurance" },
    { id: "RIT-01", name: "Sufi Whirling",      zh: "سماع",   region: "Türkiye / Egypt",  primary: "RIT", secondary: "BRE", mechanism: "trance rotation" },
    { id: "RIT-04", name: "Haka",               zh: "",       region: "Aotearoa",         primary: "RIT", secondary: "GRO", mechanism: "collective ritual" },
  ];

  function compoundFor(id, opts) {
    const e = GLYPH_ARCHIVE.find(g => g.id === id);
    if (!e) return "";
    return compound(e.primary, e.secondary, opts);
  }

  // ---------------------------------------------------------------
  // TAI CHI FIGURES — minimal vector body, profile, viewBox 0 0 200 260
  // ---------------------------------------------------------------
  // Skeleton: head (filled circle), torso, two arms, two legs —
  // each limb a quadratic through [shoulder/hip, joint, extremity].
  const TAICHI_FORM = [
    {
      n: "01", name: "Beginning", zh: "起勢", note: "Wuji. Arms float to shoulder height as if resting on water.",
      head: [97, 38],
      torso: [[97, 52], [97, 142]],
      armFar:  [[97, 66], [121, 76], [143, 72]],
      armNear: [[97, 63], [125, 70], [150, 63]],
      legFar:  [[93, 142], [90, 194], [89, 246]],
      legNear: [[101, 142], [105, 194], [106, 246]],
    },
    {
      n: "02", name: "Part the Wild Horse's Mane", zh: "野馬分鬃", note: "Weight pours forward. One hand rises as the other settles.",
      head: [116, 42],
      torso: [[114, 56], [102, 142]],
      armFar:  [[111, 72], [94, 102], [80, 120]],
      armNear: [[113, 68], [146, 54], [170, 44]],
      legFar:  [[100, 142], [72, 196], [54, 244]],
      legNear: [[104, 142], [132, 186], [134, 246]],
    },
    {
      n: "03", name: "White Crane Spreads Wings", zh: "白鶴亮翅", note: "Tall through the crown. The front toe barely touches.",
      head: [100, 36],
      torso: [[100, 50], [98, 142]],
      armFar:  [[100, 68], [88, 102], [82, 126]],
      armNear: [[100, 62], [122, 38], [134, 16]],
      legFar:  [[96, 142], [93, 194], [92, 246]],
      legNear: [[102, 142], [114, 198], [122, 238]],
    },
    {
      n: "04", name: "Brush Knee, Twist Step", zh: "摟膝拗步", note: "The palm pushes through; the other hand sweeps past the knee.",
      head: [112, 42],
      torso: [[110, 56], [100, 142]],
      armFar:  [[108, 76], [96, 110], [98, 132]],
      armNear: [[110, 68], [142, 74], [164, 70]],
      legFar:  [[98, 142], [68, 196], [50, 244]],
      legNear: [[104, 142], [128, 188], [130, 246]],
    },
    {
      n: "05", name: "Single Whip", zh: "單鞭", note: "The body opens wide — one hook hand behind, one palm ahead.",
      head: [104, 38],
      torso: [[104, 52], [100, 142]],
      armFar:  [[104, 66], [70, 72], [44, 62]],
      armNear: [[104, 64], [140, 58], [166, 50]],
      legFar:  [[96, 142], [70, 192], [58, 246]],
      legNear: [[104, 142], [132, 192], [144, 246]],
    },
    {
      n: "06", name: "Closing", zh: "收勢", note: "Everything returns. Hands settle, breath continues alone.",
      head: [98, 36],
      torso: [[98, 50], [98, 142]],
      armFar:  [[98, 64], [84, 102], [80, 134]],
      armNear: [[98, 64], [114, 102], [118, 134]],
      legFar:  [[95, 142], [93, 196], [92, 246]],
      legNear: [[101, 142], [105, 196], [106, 246]],
    },
  ];

  function limbPath(pts, w, stroke, opacity = 1) {
    const [a, b, c] = pts;
    return `<path d="M ${a[0]} ${a[1]} Q ${b[0]} ${b[1]} ${c[0]} ${c[1]}"
      fill="none" stroke="${stroke}" stroke-width="${w}"
      stroke-linecap="round" opacity="${opacity}"/>`;
  }

  function figure(poseIdx, {
    size = 220, ink = "currentColor", accent = "#8a6a3a",
    showRing = true, showGround = true, sw = 9,
  } = {}) {
    const p = TAICHI_FORM[poseIdx];
    if (!p) return "";
    const farO = 0.32;
    // dantian point ~62% down the torso
    const dx = p.torso[0][0] + (p.torso[1][0] - p.torso[0][0]) * 0.62;
    const dy = p.torso[0][1] + (p.torso[1][1] - p.torso[0][1]) * 0.62;
    const ground = showGround
      ? `<line x1="18" y1="252" x2="182" y2="252" stroke="${ink}" stroke-width="0.8" opacity="0.35"/>`
      : "";
    const ring = showRing ? `
      <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="13" fill="none" stroke="${accent}" stroke-width="1" opacity="0.9"/>
      <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="20" fill="none" stroke="${accent}" stroke-width="0.6" stroke-dasharray="1 3" opacity="0.6"/>` : "";
    return `<svg width="${size}" height="${size * 1.3}" viewBox="0 0 200 260" overflow="visible">
      ${ground}
      ${limbPath(p.armFar, sw * 0.92, ink, farO)}
      ${limbPath(p.legFar, sw * 0.92, ink, farO)}
      <path d="M ${p.torso[0][0]} ${p.torso[0][1]} L ${p.torso[1][0]} ${p.torso[1][1]}"
            fill="none" stroke="${ink}" stroke-width="${sw * 1.25}" stroke-linecap="round"/>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="13" fill="${ink}"/>
      ${limbPath(p.legNear, sw, ink)}
      ${limbPath(p.armNear, sw, ink)}
      ${ring}
    </svg>`;
  }

  window.GlyphCore = {
    PRIM_META, GLYPH_ARCHIVE, TAICHI_FORM,
    primitive, primitiveSVG, compound, compoundFor, figure,
  };
})();
