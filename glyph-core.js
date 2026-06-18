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

  // ---------------------------------------------------------------
  // ARCHIVE SEAL LANGUAGE — one stroke system, one geometry vocabulary
  //
  //   Two weights only:  primary = sw   ·   construction = sw * 0.5  (2:1)
  //   Four primitives:   circle · arc · line · point   (nothing else)
  //   Points are filled circles of a single radius.   No opacity hierarchy.
  //
  // Every seal is built through the helpers below, so no shape can drift
  // off-weight or off-grid. Centred in a 100×100 field, origin (50,50).
  // ---------------------------------------------------------------
  const TAU = Math.PI * 2;
  const pol = (r, deg, cx = 50, cy = 50) => {
    const a = (deg - 90) * Math.PI / 180;            // 0° = north, clockwise
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  };
  const f2 = (n) => n.toFixed(2);

  function _ring(r, w, stroke, cx = 50, cy = 50, cls = "") {
    return `<circle ${cls ? `class="${cls}" ` : ""}cx="${cx}" cy="${cy}" r="${f2(r)}" fill="none" stroke="${stroke}" stroke-width="${f2(w)}"/>`;
  }
  function _seg(x1, y1, x2, y2, w, stroke, cls = "") {
    return `<line ${cls ? `class="${cls}" ` : ""}x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${stroke}" stroke-width="${f2(w)}" stroke-linecap="round"/>`;
  }
  function _pt(cx, cy, r, stroke, cls = "") {
    return `<circle ${cls ? `class="${cls}" ` : ""}cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${stroke}"/>`;
  }
  // arc spanning deg a0→a1 (clockwise) on radius r, centred (cx,cy)
  function _arc(r, a0, a1, w, stroke, cx = 50, cy = 50, cls = "") {
    const p0 = pol(r, a0, cx, cy), p1 = pol(r, a1, cx, cy);
    const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return `<path ${cls ? `class="${cls}" ` : ""}d="M ${f2(p0.x)} ${f2(p0.y)} A ${f2(r)} ${f2(r)} 0 ${large} 1 ${f2(p1.x)} ${f2(p1.y)}" fill="none" stroke="${stroke}" stroke-width="${f2(w)}" stroke-linecap="round"/>`;
  }

  function primitiveSVG(fam, { stroke = "currentColor", sw = 1.4 } = {}) {
    const P = sw;            // primary stroke
    const C = sw * 0.5;      // construction stroke
    const pt = sw * 1.5;     // point radius

    switch (fam) {
      // BREATH — concentric rings breathe outward from the origin
      case "BRE": return `<g class="g-bre">
          ${_ring(14, P, stroke)}${_ring(27, P, stroke)}${_ring(40, C, stroke)}
        </g>${_pt(50, 50, pt, stroke)}`;

      // RHYTHM — equal ticks pulse in sequence along a measured line
      case "RHY": {
        const xs = [26, 38, 50, 62, 74];
        return xs.map((x) =>
          _seg(x, 34, x, 66, P, stroke, "r-tick")).join("");
      }

      // BALANCE — a beam oscillating about its centre
      case "BAL": return `<g class="g-bal">
          ${_seg(14, 50, 86, 50, P, stroke)}${_pt(14, 50, pt, stroke)}${_pt(86, 50, pt, stroke)}
        </g>${_pt(50, 50, pt * 0.9, stroke)}`;

      // GROUNDING — a plumb bob settling toward the baseline
      case "GRO": return `<g class="g-gro">
          ${_seg(50, 24, 50, 60, C, stroke)}${_pt(50, 62, pt * 1.5, stroke)}
        </g>${_seg(28, 76, 72, 76, P, stroke)}`;

      // FLOW — a single wave travelling across the field
      case "FLO": return `
        <path class="flo-line" d="M 14 50 C 26 32, 38 68, 50 50 S 74 32, 86 50"
              fill="none" stroke="${stroke}" stroke-width="${f2(P)}" stroke-linecap="round"/>
        ${_pt(14, 50, pt, stroke)}${_pt(86, 50, pt, stroke)}`;

      // MOBILITY — articulated points orbiting a fixed core
      case "MOB": {
        const dots = [0, 90, 180, 270].map(d => {
          const p = pol(36, d); return _pt(p.x, p.y, pt, stroke);
        }).join("");
        return `${_ring(18, P, stroke)}<g class="g-mob">${_ring(36, C, stroke)}${dots}</g>`;
      }

      // ENDURANCE — a single point sustained on a continuous track
      case "END": {
        const p = pol(34, 0);
        return `${_ring(34, C, stroke)}${_pt(50, 50, pt * 0.85, stroke)}<g class="g-end">${_pt(p.x, p.y, pt, stroke)}</g>`;
      }

      // POWER — four rays burst outward from a stored centre
      case "POW": {
        const rays = [45, 135, 225, 315].map(d => {
          const a = pol(13, d), b = pol(34, d);
          return _seg(a.x, a.y, b.x, b.y, P, stroke);
        }).join("");
        return `${_pt(50, 50, pt * 1.2, stroke)}<g class="g-pow">${rays}</g>`;
      }

      // AWARENESS — a reticle converging on a single focal point
      case "AWA": {
        const ticks = [0, 90, 180, 270].map(d => {
          const a = pol(34, d), b = pol(24, d);
          return _seg(a.x, a.y, b.x, b.y, P, stroke);
        }).join("");
        return `${_ring(38, C, stroke)}<g class="g-awa">${ticks}</g>${_pt(50, 50, pt * 1.1, stroke, "awa-core")}`;
      }

      // RECOVERY — arcs disperse upward and outward from the source
      case "REC": return `${_pt(50, 58, pt, stroke)}<g class="g-rec">
          ${_arc(16, -34, 34, P, stroke, 50, 58, "rec-arc")}${_arc(26, -40, 40, P, stroke, 50, 58, "rec-arc")}${_arc(36, -46, 46, C, stroke, 50, 58, "rec-arc")}
        </g>`;

      // COLLECTIVE — equal members on a shared ring, pulsing in unison
      case "COL": {
        const dots = [0, 60, 120, 180, 240, 300].map(d => {
          const p = pol(32, d); return _pt(p.x, p.y, pt, stroke, "col-dot");
        }).join("");
        return `${_ring(32, C, stroke)}<g class="g-col">${dots}</g>`;
      }

      // RITUAL — eight equal spokes radiating, turning slowly
      case "RIT": {
        const spokes = [];
        for (let i = 0; i < 8; i++) {
          const a = pol(13, i * 45), b = pol(36, i * 45);
          spokes.push(_seg(a.x, a.y, b.x, b.y, P, stroke));
        }
        return `${_ring(6, P, stroke)}<g class="g-rit">${spokes.join("")}</g>`;
      }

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
    const C = Math.max(0.7, sw * 0.5);     // construction weight (seal frame)
    // Double-rule seal — a struck collection mark, no decoration.
    const sealRing = seal ? `
      <circle cx="60" cy="60" r="56" fill="none" stroke="${stroke}" stroke-width="${C}"/>
      <circle cx="60" cy="60" r="52.5" fill="none" stroke="${stroke}" stroke-width="${C}"/>` : "";
    // Primary field, scaled 0.78 and centred in the 120 box.
    const prim = `<g transform="translate(60 60) scale(0.78) translate(-50 -50)">${primitiveSVG(primary, { stroke, sw })}</g>`;
    // Secondary action, docked in a module port at ~4 o'clock. Its stroke is
    // pre-scaled (×3 then ×0.26 ≈ ×0.78) so it reads at the same weight as the
    // primary — no accidental hierarchy between field and module.
    const port = secondary ? `
      <circle cx="98" cy="94" r="17" fill="var(--paper, #ebe3d0)" stroke="${accent}" stroke-width="${C}"/>
      <g transform="translate(98 94) scale(0.26) translate(-50 -50)">${primitiveSVG(secondary, { stroke: accent, sw: sw * 3 })}</g>` : "";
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
