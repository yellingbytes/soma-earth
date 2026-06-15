// glyph-board.js — assembles the Soma Earth glyph-system design board.
(function () {
  const G = window.GlyphSystem;
  const $ = (s) => document.querySelector(s);
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  const DIR_META = {
    A: { no: "A", name: "Scientific Taxonomy", kw: "precise · systematic · modular", note: "Each mark drawn on its visible construction field — engineering notation for the body. The grid is not hidden; it is the proof." },
    B: { no: "B", name: "Movement Periodic Table", kw: "compound · elemental · combinatorial", note: "Eleven elements of movement. Every practice is a compound — a weighted formula written in the same notation as matter itself." },
    C: { no: "C", name: "Living Glyph Language", kw: "human · cut · timeless", note: "The identical geometry, carved by hand. Marks that could have surfaced on stone, bone, or bark across forty centuries." },
    D: { no: "D", name: "Civilization Signals", kw: "planetary · detected · alive", note: "Each glyph as a transmission picked up from the field — wellness as activity observed across the surface of the earth." },
  };

  // ---------- COVER ----------
  set("cover-marks", G.keys.map((k) => `<span class="cv-g">${G.glyph(k, "C", { size: 38, construct: false })}</span>`).join(""));

  // ---------- 01 · THE PROBLEM ----------
  const problems = [
    ["Breath dominates", "A filled bullseye out-shouts every other mark."],
    ["Flow reads weak", "A timid ripple where there should be a current."],
    ["Grounding floats", "No weight, no mass, no contact with the earth."],
    ["Mobility is merely orbital", "It spins; it does not articulate or hinge."],
    ["Ritual feels generic", "An ornament that could belong to any brand."],
    ["No shared structure", "Six unrelated drawings, not one writing system."],
  ];
  set("problem-grid", problems.map(([t, d], i) => `
    <div class="prob" data-rv>
      <div class="prob-n mono">PB-${String(i + 1).padStart(2, "0")}</div>
      <div class="prob-t serif">${t}</div>
      <div class="prob-d">${d}</div>
    </div>`).join(""));

  // ---------- 02 · GEOMETRIC DNA ----------
  set("dna-prims", G.PRIMITIVES.map((p) => `
    <div class="prim" data-rv>
      <div class="prim-sym mono">${p.sym}</div>
      <div class="prim-k serif">${p.k}</div>
      <div class="prim-note mono">${p.note}</div>
    </div>`).join(""));

  // construction field demo — show the field, then BRE born on it
  set("dna-field", `
    <div class="field-step" data-rv>
      <div class="fs-svg">${constructionOnly()}</div>
      <div class="fs-cap mono">01 · THE FIELD<br/><span>100-unit square · boundary ⌀72 · central axis · 9² grid</span></div>
    </div>
    <div class="field-arrow mono">→</div>
    <div class="field-step" data-rv>
      <div class="fs-svg" style="color:var(--ink)">${G.glyph("MOB", "A", { size: 150 })}</div>
      <div class="fs-cap mono">02 · A MARK IS BORN<br/><span>MOB · Mobility · two bones, one pivot, a range arc</span></div>
    </div>
    <div class="field-arrow mono">→</div>
    <div class="field-step" data-rv>
      <div class="fs-svg" style="color:var(--ink)">${G.glyph("MOB", "B", { size: 150, accent: G.CATS.kinetic.color })}</div>
      <div class="fs-cap mono">03 · THE GRID FALLS AWAY<br/><span>Only the mark remains — but its bones are exact</span></div>
    </div>`);

  // ---------- 03 · THE VOCABULARY (resolved, neutral direction A w/o grid) ----------
  set("vocab-grid", G.keys.map((k) => {
    const d = G.DIMS[k];
    const cat = G.CATS[d.cat];
    return `
    <div class="vc" data-rv>
      <div class="vc-top">
        <span class="vc-id mono">${k}</span>
        <span class="vc-cat mono" style="color:${cat.color}">● ${cat.label}</span>
      </div>
      <div class="vc-svg" style="color:var(--ink)">${G.glyph(k, "A", { size: 116, construct: false })}</div>
      <div class="vc-name serif">${d.name}</div>
      <div class="vc-role serif">“${d.role}”</div>
      <div class="vc-from mono">${d.from.join(" + ").toUpperCase()}</div>
      <div class="vc-fix">${d.fixes}</div>
    </div>`;
  }).join(""));

  // ---------- 04 · FOUR DIRECTIONS ----------
  ["A", "B", "C", "D"].forEach((dir) => {
    const m = DIR_META[dir];
    const showcase = dir === "B" ? periodicTable() : directionRow(dir);
    set(`dir-${dir}`, `
      <div class="dir-head" data-rv>
        <div class="dir-no serif">${m.no}</div>
        <div class="dir-meta">
          <h3 class="serif">${m.name}</h3>
          <div class="dir-kw mono">${m.kw.toUpperCase()}</div>
          <p class="dir-note serif">${m.note}</p>
        </div>
      </div>
      ${showcase}`);
  });

  function directionRow(dir) {
    const wrap = dir === "D" ? "dir-row is-dark" : "dir-row";
    return `<div class="${wrap}" data-rv>` + G.keys.map((k) => {
      const d = G.DIMS[k];
      return `<div class="dr-cell">
        <div class="dr-svg">${G.glyph(k, dir, { size: 92 })}</div>
        <div class="dr-id mono">${k}</div>
        <div class="dr-name serif">${d.name}</div>
      </div>`;
    }).join("") + openCell("dr") + `</div>`;
  }

  // an "open system" cell — the language is extensible by design
  function openCell(kind) {
    if (kind === "dr") return `<div class="dr-cell dr-open">
      <div class="dr-svg"><svg width="92" height="92" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.6"/><line x1="50" y1="40" x2="50" y2="60" stroke="currentColor" stroke-width="1"/><line x1="40" y1="50" x2="60" y2="50" stroke="currentColor" stroke-width="1"/></svg></div>
      <div class="dr-id mono">12 +</div>
      <div class="dr-name serif" style="font-style:italic;opacity:0.7">open</div>
    </div>`;
    return `<div class="pt-cell pt-open" style="--cat:var(--rule)">
      <div class="pt-top"><span class="pt-no mono">12</span><span class="pt-el serif">+</span></div>
      <div class="pt-svg"><svg width="74" height="74" viewBox="0 0 100 100"><circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" opacity="0.5"/><line x1="50" y1="42" x2="50" y2="58" stroke="currentColor" stroke-width="1.4"/><line x1="42" y1="50" x2="58" y2="50" stroke="currentColor" stroke-width="1.4"/></svg></div>
      <div class="pt-name serif" style="font-style:italic;opacity:0.7">open</div>
      <div class="pt-role mono">THE ARCHIVE GROWS</div>
    </div>`;
  }

  function periodicTable() {
    // group by category in reading order
    const order = ["primal", "kinetic", "structural", "social", "sustaining"];
    const byCat = {};
    G.keys.forEach((k) => { const c = G.DIMS[k].cat; (byCat[c] ||= []).push(k); });
    const cells = [];
    let n = 0;
    order.forEach((cat) => byCat[cat].forEach((k) => {
      n++;
      const d = G.DIMS[k], col = G.CATS[d.cat].color;
      cells.push(`
        <div class="pt-cell" data-rv style="--cat:${col}">
          <div class="pt-top">
            <span class="pt-no mono">${String(n).padStart(2, "0")}</span>
            <span class="pt-el serif">${d.el}</span>
          </div>
          <div class="pt-svg">${G.glyph(k, "B", { size: 74, accent: col })}</div>
          <div class="pt-name serif">${d.name}</div>
          <div class="pt-role mono">${k} · ${d.role.replace("the ", "")}</div>
        </div>`);
    }));
    const legend = order.map((c) => `<span class="pt-leg mono"><i style="background:${G.CATS[c].color}"></i>${G.CATS[c].label}</span>`).join("");
    return `
      <div class="pt-grid" data-rv>${cells.join("")}${openCell("pt")}</div>
      <div class="pt-legend">${legend}</div>
      <div class="pt-compounds">
        <div class="sub-label mono" data-rv>◌ COMPOUNDS · PRACTICE = WEIGHTED FORMULA</div>
        ${G.COMPOUNDS.map(compoundRow).join("")}
      </div>`;
  }

  function compoundRow(c) {
    const dom = G.dominant(c.comp);
    const bar = Object.entries(c.comp).sort((a, b) => b[1] - a[1]).map(([k, v]) => {
      const col = G.CATS[G.DIMS[k].cat].color;
      return `<span class="cmp-seg" style="width:${v}%;background:${col}" title="${G.DIMS[k].name} ${v}%">
                <span class="cmp-seg-l mono">${G.DIMS[k].el}${G.subscript(v / 10)}</span>
              </span>`;
    }).join("");
    return `
      <div class="cmp" data-rv>
        <div class="cmp-glyph" style="color:var(--ink)">${G.glyph(dom, "B", { size: 56, accent: G.CATS[G.DIMS[dom].cat].color })}</div>
        <div class="cmp-meta">
          <span class="cmp-id mono">${c.id}</span>
          <span class="cmp-name serif">${c.name}</span>
          <span class="cmp-region mono">${c.region.toUpperCase()}</span>
        </div>
        <div class="cmp-formula serif">${G.formula(c.comp)}</div>
        <div class="cmp-bar">${bar}</div>
      </div>`;
  }

  // ---------- 05 · APPLICATIONS ----------
  set("apps", [
    appArchiveCard(), appAtlas(), appPoster(), appAppUI(), appApparel(), appPackaging(),
  ].join(""));

  function appFrame(label, body, cls = "") {
    return `<figure class="app ${cls}" data-rv>
      <div class="app-body">${body}</div>
      <figcaption class="mono">${label}</figcaption>
    </figure>`;
  }

  function appArchiveCard() {
    const c = G.COMPOUNDS[0];
    const dom = G.dominant(c.comp);
    return appFrame("ARCHIVE CARD · 89 × 127MM", `
      <div class="ac">
        <div class="ac-head">
          <span class="mono">${c.id}</span><span class="mono">SOMA · IV</span>
        </div>
        <div class="ac-glyph" style="color:var(--ink)">${G.glyph(dom, "A", { size: 150, construct: false })}</div>
        <div class="ac-name serif">${c.name}</div>
        <div class="ac-formula serif">${G.formula(c.comp)}</div>
        <div class="ac-foot mono">${c.region.toUpperCase()} · BREATH + FLOW</div>
      </div>`);
  }

  function appAtlas() {
    // abstract glyph constellation over a faint graticule
    const pts = [["BRE", 30, 38], ["RHY", 64, 30], ["FLO", 22, 66], ["RIT", 78, 58], ["COL", 52, 74], ["MOB", 48, 46]];
    const grid = [];
    for (let x = 12; x <= 88; x += 19) grid.push(`<line x1="${x}" y1="6" x2="${x}" y2="94" stroke="var(--rule)" stroke-width="0.3" opacity="0.5"/>`);
    for (let y = 12; y <= 88; y += 19) grid.push(`<line x1="6" y1="${y}" x2="94" y2="${y}" stroke="var(--rule)" stroke-width="0.3" opacity="0.5"/>`);
    const nodes = pts.map(([k, x, y]) =>
      `<g transform="translate(${x - 7} ${y - 7})" style="color:var(--ink)">${G.glyph(k, "D", { size: 14, accent: G.CATS[G.DIMS[k].cat].color })}</g>`).join("");
    return appFrame("WORLD ATLAS · SIGNAL PLOT", `
      <div class="atl">
        <svg viewBox="0 0 100 100" width="100%" height="100%">${grid.join("")}
          <line x1="6" y1="50" x2="94" y2="50" stroke="var(--bronze)" stroke-width="0.4" stroke-dasharray="1 2"/>
          ${nodes}
        </svg>
      </div>`);
  }

  function appPoster() {
    return appFrame("MUSEUM POSTER · B1", `
      <div class="pos">
        <div class="pos-top mono">SOMA EARTH · PLATE II</div>
        <div class="pos-glyph" style="color:var(--paper)">${G.glyph("RIT", "C", { size: 118, construct: false })}</div>
        <div class="pos-title serif">Human Rhythm Map</div>
        <div class="pos-foot mono">THE VITALITY ARCHIVE · MMXXVI</div>
      </div>`);
  }

  function appAppUI() {
    const nav = ["BRE", "RHY", "FLO", "RIT"].map((k, i) =>
      `<div class="ui-tab ${i === 0 ? "on" : ""}" style="color:${i === 0 ? "var(--ink)" : "var(--ink-3)"}">${G.glyph(k, "B", { size: 24, accent: G.CATS[G.DIMS[k].cat].color })}</div>`).join("");
    return appFrame("APP UI · ARCHIVE TAB", `
      <div class="ui">
        <div class="ui-status mono"><span>9:41</span><span>SOMA</span><span>◌</span></div>
        <div class="ui-h serif">Breath cultures</div>
        <div class="ui-sub mono">12 PRACTICES · ⌀ FIELD</div>
        <div class="ui-list">
          ${G.COMPOUNDS.slice(0, 3).map((c) => `
            <div class="ui-row">
              <span style="color:var(--ink)">${G.glyph(G.dominant(c.comp), "A", { size: 30, construct: false })}</span>
              <span class="ui-row-n serif">${c.name}</span>
              <span class="ui-row-f mono">${G.formula(c.comp)}</span>
            </div>`).join("")}
        </div>
        <div class="ui-nav">${nav}</div>
      </div>`);
  }

  function appApparel() {
    return appFrame("APPAREL · CHEST PRINT", `
      <div class="appa">
        <div class="appa-tee">
          <div class="appa-mark" style="color:var(--paper)">${G.glyph("FLO", "C", { size: 84, construct: false })}</div>
          <div class="appa-cap mono">FL₁₀ · FLOW</div>
        </div>
      </div>`);
  }

  function appPackaging() {
    const row = ["BRE", "RHY", "FLO", "RIT", "GRO"].map((k) =>
      `<span style="color:var(--ink)">${G.glyph(k, "A", { size: 30, construct: false })}</span>`).join("");
    return appFrame("PACKAGING · RITUAL CARD DECK", `
      <div class="pkg">
        <div class="pkg-sleeve">
          <div class="pkg-top mono">SOMA EARTH</div>
          <div class="pkg-mid serif">Ritual<br/>Cards</div>
          <div class="pkg-row">${row}</div>
          <div class="pkg-foot mono">11 ELEMENTS · 138 COMPOUNDS</div>
        </div>
      </div>`);
  }

  // construction-only field (no glyph)
  function constructionOnly() {
    return G.field(150);
  }

  // ---------- scroll reveals ----------
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll("[data-rv]").forEach((el) => {
        gsap.from(el, {
          y: 22, opacity: 0, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
    });
  }

  // header shadow on scroll
  addEventListener("scroll", () => {
    $("#bd-header").classList.toggle("is-scrolled", scrollY > 30);
  }, { passive: true });
})();
