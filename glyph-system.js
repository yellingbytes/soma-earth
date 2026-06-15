// glyph-system.js — Soma Earth · The Vitality Archive
// A civilization-scale classification language.
//
// ARCHITECTURE (the whole argument):
//   Each DIMENSION is defined ONCE as an ordered list of geometric
//   instructions drawn from a fixed primitive vocabulary. The four
//   DIRECTIONS (Scientific / Periodic / Living / Signals) are four
//   RENDERERS over that identical instruction set. Same DNA, four
//   expressions — which is what makes it a language, not an icon set.

(function () {
  "use strict";

  // ----------------------------------------------------------------
  // 0 · CANON — the construction field every glyph is born on
  // ----------------------------------------------------------------
  const BOX = 100, C = 50, BOUND = 36, UNIT = 11;

  const PRIMITIVES = [
    { k: "Circle", sym: "○", note: "the self · containment" },
    { k: "Line",   sym: "│", note: "the spine · direction" },
    { k: "Axis",   sym: "+", note: "orientation · mirror" },
    { k: "Orbit",  sym: "◜", note: "rotation · range" },
    { k: "Pulse",  sym: "▍", note: "beat · interval" },
    { k: "Wave",   sym: "∿", note: "continuity · breath" },
  ];

  // ----------------------------------------------------------------
  // 1 · GEOMETRY HELPERS
  // ----------------------------------------------------------------
  const TAU = Math.PI * 2;
  const pol = (cx, cy, r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const f = (n) => n.toFixed(2);

  function arcD(cx, cy, r, a0, a1) {
    const [x0, y0] = pol(cx, cy, r, a0);
    const [x1, y1] = pol(cx, cy, r, a1);
    const large = Math.abs(a1 - a0) % 360 > 180 ? 1 : 0;
    const sweep = a1 > a0 ? 1 : 0;
    return `M ${f(x0)} ${f(y0)} A ${r} ${r} 0 ${large} ${sweep} ${f(x1)} ${f(y1)}`;
  }
  function waveD(x1, x2, y, amp, cycles, damp) {
    const n = 48; let d = "";
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x1 + (x2 - x1) * t;
      const env = damp ? Math.exp(-2.1 * t) : 1;
      const yy = y - amp * env * Math.sin(t * cycles * TAU);
      d += (i ? " L" : "M") + ` ${f(x)} ${f(yy)}`;
    }
    return d;
  }

  // ----------------------------------------------------------------
  // 2 · DIMENSIONS — instruction sets (the shared DNA)
  //   p flags: w = stroke-weight multiplier, o = opacity,
  //   fill = filled, dash = dashed, sub = construction-only line
  // ----------------------------------------------------------------
  const DIMS = {
    BRE: {
      name: "Breath", el: "Br", role: "the field", cat: "primal",
      from: ["Circle", "Wave"], fixes: "balanced — expands both ways, never a filled bullseye",
      parts: [
        { k: "circle", cx: C, cy: C, r: 10 },
        { k: "arc", cx: C, cy: C, r: 20, a0: 35, a1: 145 },
        { k: "arc", cx: C, cy: C, r: 20, a0: 215, a1: 325 },
        { k: "arc", cx: C, cy: C, r: 30, a0: 52, a1: 128 },
        { k: "arc", cx: C, cy: C, r: 30, a0: 232, a1: 308 },
        { k: "dot", cx: C, cy: C, r: 2 },
      ],
    },
    RHY: {
      name: "Rhythm", el: "Rh", role: "the beat", cat: "primal",
      from: ["Pulse", "Line"], fixes: "grouped, varied intervals — a beat, not a metric ruler",
      parts: (() => {
        const xs = [27, 38.5, 50, 61.5, 73], h = [13, 26, 17, 28, 12];
        const a = [{ k: "line", x1: 20, y1: C, x2: 80, y2: C, w: 0.55, o: 0.45 }];
        xs.forEach((x, i) => a.push({ k: "line", x1: x, y1: C - h[i] / 2, x2: x, y2: C + h[i] / 2, w: 1.5 }));
        return a;
      })(),
    },
    FLO: {
      name: "Flow", el: "Fl", role: "the current", cat: "kinetic",
      from: ["Wave", "Axis"], fixes: "full-width, double-amplitude — a strong current, not a ripple",
      parts: [
        { k: "line", x1: 14, y1: C, x2: 86, y2: C, w: 0.5, o: 0.3 },
        { k: "path", d: waveD(15, 85, C, 17, 1.5), w: 1.15 },
        { k: "dot", cx: 15, cy: C, r: 2 },
        { k: "dot", cx: 85, cy: C, r: 2 },
      ],
    },
    RIT: {
      name: "Ritual", el: "Ri", role: "the centre", cat: "social",
      from: ["Axis", "Orbit"], fixes: "radial mirror-symmetry — ceremonial, never a generic star",
      parts: (() => {
        const a = [{ k: "circle", cx: C, cy: C, r: 7 }, { k: "dot", cx: C, cy: C, r: 2 }];
        for (let i = 0; i < 8; i++) {
          const ang = i * 45, len = i % 2 ? 23 : 31;
          const [x1, y1] = pol(C, C, 8, ang);
          const [x2, y2] = pol(C, C, len, ang);
          a.push({ k: "line", x1, y1, x2, y2, w: i % 2 ? 0.8 : 1 });
        }
        return a;
      })(),
    },
    MOB: {
      name: "Mobility", el: "Mo", role: "the joint", cat: "kinetic",
      from: ["Line", "Orbit"], fixes: "an articulated hinge with a range arc — jointed, not orbital",
      parts: [
        { k: "line", x1: 30, y1: 70, x2: C, y2: 42, w: 1.1 },
        { k: "line", x1: C, y1: 42, x2: 72, y2: 64, w: 1.1 },
        { k: "path", d: arcD(C, 42, 13, 45, 125), w: 0.6, o: 0.7 },
        { k: "dot", cx: C, cy: 42, r: 2.6 },
      ],
    },
    GRO: {
      name: "Grounding", el: "Gr", role: "the weight", cat: "structural",
      from: ["Line", "Axis"], fixes: "mass settling onto a heavy double base — communicates weight",
      parts: [
        { k: "poly", pts: [[36, 30], [64, 30], [C, 56]], close: true },
        { k: "line", x1: 20, y1: 64, x2: 80, y2: 64, w: 1.7 },
        { k: "line", x1: 30, y1: 71, x2: 70, y2: 71, w: 0.8, o: 0.6 },
      ],
    },
    BAL: {
      name: "Balance", el: "Ba", role: "the fulcrum", cat: "structural",
      from: ["Line", "Axis", "Circle"], fixes: "a beam poised on a fulcrum with paired weights",
      parts: [
        { k: "poly", pts: [[44, 68], [56, 68], [C, 57]], close: true, fill: true },
        { k: "line", x1: 22, y1: 52, x2: 78, y2: 52, w: 1.1 },
        { k: "line", x1: C, y1: 52, x2: C, y2: 57, w: 0.8 },
        { k: "circle", cx: 24, cy: 48, r: 4 },
        { k: "circle", cx: 76, cy: 48, r: 4 },
      ],
    },
    COL: {
      name: "Collective", el: "Co", role: "the network", cat: "social",
      from: ["Circle", "Orbit"], fixes: "discrete nodes sharing one orbit",
      parts: (() => {
        const a = [{ k: "circle", cx: C, cy: C, r: 27, w: 0.7, dash: true }, { k: "dot", cx: C, cy: C, r: 2.4 }];
        for (let i = 0; i < 5; i++) {
          const [x, y] = pol(C, C, 27, -90 + i * 72);
          a.push({ k: "dot", cx: x, cy: y, r: 3.8 });
        }
        return a;
      })(),
    },
    END: {
      name: "Endurance", el: "En", role: "the sustain", cat: "sustaining",
      from: ["Line", "Pulse"], fixes: "a sustained line crossing the full field with even marks",
      parts: (() => {
        const a = [{ k: "line", x1: 8, y1: C, x2: 92, y2: C, w: 1.1 }];
        [24, 38, 52, 66, 80].forEach((x) => a.push({ k: "line", x1: x, y1: C - 5, x2: x, y2: C + 5, w: 0.8 }));
        return a;
      })(),
    },
    AWA: {
      name: "Awareness", el: "Aw", role: "the attention", cat: "sustaining",
      from: ["Circle", "Axis"], fixes: "an open aperture with a centre point, radiating outward",
      parts: [
        { k: "circle", cx: C, cy: C, r: 23 },
        { k: "dot", cx: C, cy: C, r: 3 },
        { k: "line", x1: C, y1: 27, x2: C, y2: 18, w: 0.9 },
        { k: "line", x1: C, y1: 73, x2: C, y2: 82, w: 0.9 },
        { k: "line", x1: 27, y1: C, x2: 18, y2: C, w: 0.9 },
        { k: "line", x1: 73, y1: C, x2: 82, y2: C, w: 0.9 },
      ],
    },
    REC: {
      name: "Recovery", el: "Re", role: "the settle", cat: "sustaining",
      from: ["Wave", "Line"], fixes: "a damped oscillation settling to rest",
      parts: [
        { k: "line", x1: 14, y1: C, x2: 86, y2: C, w: 0.5, o: 0.3 },
        { k: "path", d: waveD(16, 84, C, 19, 2.25, true), w: 1.1 },
        { k: "dot", cx: 84, cy: C, r: 2 },
      ],
    },
  };

  const CATS = {
    primal:     { label: "Primal",     color: "#3f5a6b" },
    kinetic:    { label: "Kinetic",    color: "#566b4a" },
    structural: { label: "Structural", color: "#8a6a3a" },
    social:     { label: "Social",     color: "#8d3f30" },
    sustaining: { label: "Sustaining", color: "#b9863e" },
  };

  // ----------------------------------------------------------------
  // 3 · RENDERER — one part → svg element, styled by direction
  // ----------------------------------------------------------------
  function part(p, st) {
    const sw = (p.w || 1) * st.sw;
    const op = p.o != null ? p.o : 1;
    const cap = st.cap, join = st.join;
    const common = `stroke="currentColor" stroke-width="${f(sw)}" stroke-linecap="${cap}" stroke-linejoin="${join}" opacity="${op}" fill="none"`;
    switch (p.k) {
      case "circle":
        return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${common} ${p.dash ? `stroke-dasharray="1.6 3"` : ""}/>`;
      case "dot":
        return `<circle cx="${f(p.cx)}" cy="${f(p.cy)}" r="${p.r}" fill="currentColor" opacity="${op}"/>`;
      case "line":
        return `<line x1="${f(p.x1)}" y1="${f(p.y1)}" x2="${f(p.x2)}" y2="${f(p.y2)}" ${common} ${p.dash ? `stroke-dasharray="1.6 3"` : ""}/>`;
      case "path":
        return `<path d="${p.d}" ${common}/>`;
      case "poly": {
        const d = p.pts.map((pt, i) => (i ? "L" : "M") + ` ${pt[0]} ${pt[1]}`).join(" ") + (p.close ? " Z" : "");
        return p.fill
          ? `<path d="${d}" fill="currentColor" opacity="${op}"/>`
          : `<path d="${d}" ${common}/>`;
      }
      default: return "";
    }
  }

  const STYLE = {
    A: { sw: 1.3, cap: "butt",  join: "miter" },
    B: { sw: 2.0, cap: "round", join: "round" },
    C: { sw: 3.0, cap: "round", join: "round", hand: true },
    D: { sw: 1.1, cap: "round", join: "round", signal: true },
  };

  function constructionLayer() {
    let g = `<g opacity="0.85">`;
    // unit grid dots
    for (let x = UNIT; x < BOX; x += UNIT)
      for (let y = UNIT; y < BOX; y += UNIT)
        g += `<circle cx="${x}" cy="${y}" r="0.4" fill="#b9863e" opacity="0.5"/>`;
    // boundary + frame + axis
    g += `<rect x="6" y="6" width="88" height="88" fill="none" stroke="#b9863e" stroke-width="0.3" opacity="0.5"/>`;
    g += `<circle cx="${C}" cy="${C}" r="${BOUND}" fill="none" stroke="#b9863e" stroke-width="0.4" stroke-dasharray="1 2.5" opacity="0.8"/>`;
    g += `<line x1="${C}" y1="6" x2="${C}" y2="94" stroke="#b9863e" stroke-width="0.3" opacity="0.5"/>`;
    g += `<line x1="6" y1="${C}" x2="94" y2="${C}" stroke="#b9863e" stroke-width="0.3" opacity="0.5"/>`;
    // corner registration ticks
    [[6,6],[94,6],[6,94],[94,94]].forEach(([x,y]) => {
      const dx = x < C ? 5 : -5, dy = y < C ? 5 : -5;
      g += `<line x1="${x}" y1="${y}" x2="${x+dx}" y2="${y}" stroke="#1c1813" stroke-width="0.5"/>`;
      g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+dy}" stroke="#1c1813" stroke-width="0.5"/>`;
    });
    return g + `</g>`;
  }

  function signalLayer(accent) {
    // scan waveform + dashed orbit + coordinate ticks (behind glyph)
    let g = `<g>`;
    g += `<path d="${waveD(2, 98, C, 6, 3)}" fill="none" stroke="${accent}" stroke-width="0.5" opacity="0.32"/>`;
    g += `<circle cx="${C}" cy="${C}" r="${BOUND + 4}" fill="none" stroke="${accent}" stroke-width="0.4" stroke-dasharray="0.8 3" opacity="0.45"/>`;
    [[8,8],[92,8],[8,92],[92,92]].forEach(([x,y]) => {
      g += `<circle cx="${x}" cy="${y}" r="0.9" fill="${accent}" opacity="0.6"/>`;
    });
    return g + `</g>`;
  }

  // Main: render a dimension in a direction
  function glyph(key, dir = "A", opts = {}) {
    const d = DIMS[key]; if (!d) return "";
    const size = opts.size || 100;
    const st = STYLE[dir] || STYLE.A;
    const accent = opts.accent || CATS[d.cat].color;
    let inner = "";

    if (dir === "A" && opts.construct !== false) inner += constructionLayer();
    if (dir === "D") inner += signalLayer(accent);

    const body = d.parts.map((p) => part(p, st)).join("");

    if (st.hand) {
      // carved double-pass for the living script
      inner += `<g transform="translate(0.8 1)" opacity="0.28">${body}</g>`;
      inner += `<g>${body}</g>`;
    } else if (st.signal) {
      inner += `<g filter="url(#sgGlow)" opacity="0.55">${body}</g>`;
      inner += `<g>${body}</g>`;
    } else {
      inner += body;
    }

    const defs = st.signal
      ? `<defs><filter id="sgGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9"/></filter></defs>`
      : "";

    return `<svg class="sg sg-${dir}" width="${size}" height="${size}" viewBox="0 0 ${BOX} ${BOX}" overflow="visible">${defs}${inner}</svg>`;
  }

  // ----------------------------------------------------------------
  // 4 · COMPOUNDS — practices as weighted compositions (Direction B)
  // ----------------------------------------------------------------
  const SUB = "₀₁₂₃₄₅₆₇₈₉";
  const subscript = (n) => String(n).split("").map((c) => SUB[+c] || c).join("");

  const COMPOUNDS = [
    { id: "BRE-01", name: "Tai Chi",       region: "China",       comp: { BRE: 40, FLO: 30, GRO: 20, BAL: 10 } },
    { id: "BRE-03", name: "Yoga",          region: "India",       comp: { BRE: 40, RIT: 30, BAL: 20, AWA: 10 } },
    { id: "RIT-01", name: "Sufi Whirling", region: "Türkiye",     comp: { RIT: 50, MOB: 20, AWA: 20, BAL: 10 } },
    { id: "FLO-01", name: "Capoeira",      region: "Brazil",      comp: { FLO: 40, RHY: 30, MOB: 20, GRO: 10 } },
    { id: "RHY-02", name: "Eskista",       region: "Ethiopia",    comp: { RHY: 60, COL: 20, FLO: 20 } },
    { id: "RHY-01", name: "Radio Taisō",   region: "Japan",       comp: { RHY: 40, MOB: 30, COL: 20, END: 10 } },
    { id: "GRO-02", name: "Nordic Walking",region: "Finland",     comp: { END: 40, GRO: 30, RHY: 20, BAL: 10 } },
    { id: "RIT-04", name: "Haka",          region: "Aotearoa",    comp: { COL: 40, RIT: 30, GRO: 20, RHY: 10 } },
  ];

  function formula(comp) {
    return Object.entries(comp)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${DIMS[k].el}${subscript(v / 10)}`)
      .join("");
  }
  function dominant(comp) {
    return Object.entries(comp).sort((a, b) => b[1] - a[1])[0][0];
  }

  // Construction field only (no glyph) — for the DNA section
  function field(size = 100) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${BOX} ${BOX}" overflow="visible">${constructionLayer()}</svg>`;
  }

  window.GlyphSystem = {
    BOX, C, BOUND, UNIT, PRIMITIVES, DIMS, CATS, COMPOUNDS,
    glyph, field, formula, dominant, subscript,
    keys: Object.keys(DIMS),
  };
})();
