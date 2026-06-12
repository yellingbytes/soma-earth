// practice.jsx — Immersive practice mode (Tai Chi · BRE-01)

function PracticeScreen() {
  return (
    <div className="soma" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--paper)", position: "relative" }}>

      {/* Minimal chrome */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 28px", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ink-3)" }}>
        <span>◌ Practice · Session 01</span>
        <span>BRE-01 / 太極拳</span>
        <span>↳ Exit quietly</span>
      </div>

      {/* The Stage */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "260px 1fr 260px", gap: 0, borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)", minHeight: 0 }}>

        {/* LEFT — score / movements */}
        <div style={{ padding: "26px 22px", borderRight: "1px solid var(--rule)", display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <div className="tag tag-bronze">◉ The Score · 11 forms</div>
            <div className="serif" style={{ fontSize: 22, lineHeight: 1.15, marginTop: 8 }}>Yang short form, abbreviated for morning.</div>
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {[
              [1,  "Beginning · 起勢",          "wuji → taiji",       "now"],
              [2,  "Part wild horse's mane",   "left, right, left",  ""],
              [3,  "White crane spreads wings",  "yin shoulder",       ""],
              [4,  "Brush knee · twist step",   "diagonal x3",        ""],
              [5,  "Hand strums the lute",      "soft hinge",         ""],
              [6,  "Repulse the monkey",        "retreat x4",         ""],
              [7,  "Grasp the bird's tail",     "ward, roll, press",  ""],
              [8,  "Single whip",               "outward extension",  ""],
              [9,  "Wave hands like clouds",    "lateral · 6 cycles", ""],
              [10, "Cross hands · gather",      "centring",           ""],
              [11, "Closing · 收勢",            "return to wuji",     ""],
            ].map(([n, name, sub, badge]) => {
              const active = badge === "now";
              return (
                <div key={n} style={{
                  display: "grid", gridTemplateColumns: "24px 1fr auto",
                  gap: 10, alignItems: "baseline",
                  paddingBottom: 8,
                  borderBottom: "1px dashed var(--rule-soft)",
                  color: active ? "var(--ink)" : "var(--ink-3)",
                }}>
                  <span className="mono" style={{ fontSize: 10, color: active ? "var(--bronze)" : "var(--ink-3)", letterSpacing: "0.14em" }}>
                    {String(n).padStart(2, "0")}
                  </span>
                  <span>
                    <div className="serif" style={{ fontSize: 13, lineHeight: 1.2 }}>{name}</div>
                    <div className="mono" style={{ fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.12em", marginTop: 2, textTransform: "uppercase" }}>{sub}</div>
                  </span>
                  {active && <span className="mono" style={{ fontSize: 9, letterSpacing: "0.14em", color: "var(--bronze)" }}>◌ NOW</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER — the breathing field */}
        <div style={{ position: "relative", background: "var(--mineral)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>

          {/* outer breath rings */}
          <svg viewBox="0 0 600 600" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <defs>
              <radialGradient id="centergrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--paper)" stopOpacity="0"/>
                <stop offset="100%" stopColor="var(--paper)" stopOpacity="0.6"/>
              </radialGradient>
            </defs>
            {/* slow trajectory background */}
            <path d="M 60 360 C 160 220, 280 220, 300 320 S 480 460, 540 280"
                  stroke="var(--ink-2)" strokeWidth="0.4" fill="none" opacity="0.18"/>
            <path d="M 60 220 C 200 320, 320 200, 360 320 S 500 380, 560 240"
                  stroke="var(--ink-2)" strokeWidth="0.4" fill="none" opacity="0.12"/>

            {/* breathing rings */}
            {[60, 110, 165, 225, 290].map((r, i) => (
              <circle key={r} cx="300" cy="300" r={r}
                      fill="none" stroke="var(--bronze)"
                      strokeWidth={i === 0 ? 0.9 : 0.5}
                      opacity={0.8 - i*0.12}
                      strokeDasharray={i === 4 ? "1 3" : "none"} />
            ))}

            {/* north/south/east/west tick marks */}
            {[0, 90, 180, 270].map(a => (
              <g key={a} transform={`rotate(${a} 300 300)`}>
                <line x1="300" y1="6" x2="300" y2="20" stroke="var(--ink-2)" strokeWidth="0.5"/>
              </g>
            ))}

            <rect x="0" y="0" width="600" height="600" fill="url(#centergrad)"/>
          </svg>

          {/* center text */}
          <div style={{ position: "relative", textAlign: "center", zIndex: 1 }}>
            <div className="tag tag-bronze" style={{ marginBottom: 18 }}>◌ INHALE · 5 COUNT</div>
            <div className="serif" style={{ fontSize: 56, lineHeight: 1, letterSpacing: "-0.012em", color: "var(--ink)", fontStyle: "italic" }}>
              Begin.
            </div>
            <div className="serif" style={{ marginTop: 18, fontSize: 14, color: "var(--ink-2)", maxWidth: 360, lineHeight: 1.5, fontStyle: "italic" }}>
              Let the heels root. The crown floats. Watch the air move you, not the other way around.
            </div>
            <div className="mono" style={{ marginTop: 26, fontSize: 10, letterSpacing: "0.2em", color: "var(--ink-3)" }}>
              FORM 01 / 11 · 00:24 / 18:00
            </div>
          </div>

          {/* corner field-mic */}
          <div style={{ position: "absolute", bottom: 18, left: 18, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--earth-green)", boxShadow: "0 0 0 3px rgba(86,107,74,0.18)" }}/>
            <span className="mono" style={{ fontSize: 9, color: "var(--ink-2)", letterSpacing: "0.16em" }}>FIELD MIC · DAWN · WĀNAKĀ STREAM 02</span>
          </div>
          <div style={{ position: "absolute", bottom: 18, right: 18 }}>
            <GlyphPulse size={120} stroke="var(--ink-2)" />
          </div>
        </div>

        {/* RIGHT — body schema */}
        <div style={{ padding: "26px 22px", borderLeft: "1px solid var(--rule)", display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <div className="tag">Mechanism</div>
            <div className="serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 8 }}>Breath, lengthened.</div>
          </div>

          {/* Body diagram */}
          <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
            <svg width="170" height="240" viewBox="0 0 170 240" fill="none">
              {/* head */}
              <circle cx="85" cy="28" r="16" stroke="var(--ink-2)" strokeWidth="0.6"/>
              {/* spine */}
              <line x1="85" y1="44" x2="85" y2="170" stroke="var(--ink-2)" strokeWidth="0.6"/>
              {/* shoulders */}
              <line x1="50" y1="62" x2="120" y2="62" stroke="var(--ink-2)" strokeWidth="0.5"/>
              {/* arms */}
              <path d="M50 62 Q 32 110 28 156" stroke="var(--ink-2)" strokeWidth="0.5" fill="none"/>
              <path d="M120 62 Q 138 110 142 156" stroke="var(--ink-2)" strokeWidth="0.5" fill="none"/>
              {/* hips */}
              <line x1="60" y1="170" x2="110" y2="170" stroke="var(--ink-2)" strokeWidth="0.5"/>
              {/* legs */}
              <line x1="60" y1="170" x2="56" y2="232" stroke="var(--ink-2)" strokeWidth="0.5"/>
              <line x1="110" y1="170" x2="114" y2="232" stroke="var(--ink-2)" strokeWidth="0.5"/>

              {/* breath field at lower dantian */}
              <circle cx="85" cy="118" r="22" stroke="var(--bronze)" strokeWidth="0.6" fill="none"/>
              <circle cx="85" cy="118" r="14" stroke="var(--bronze)" strokeWidth="0.6" fill="none" opacity="0.6"/>
              <circle cx="85" cy="118" r="6"  stroke="var(--bronze)" strokeWidth="0.6" fill="var(--bronze)" opacity="0.4"/>

              {/* labels */}
              <line x1="105" y1="118" x2="140" y2="118" stroke="var(--ink-3)" strokeWidth="0.4"/>
              <text x="142" y="116" fontFamily="var(--mono)" fontSize="7" letterSpacing="1" fill="var(--ink-2)">DAN·TIAN</text>
              <text x="142" y="124" fontFamily="var(--mono)" fontSize="7" letterSpacing="1" fill="var(--ink-3)">下丹田</text>

              <line x1="85" y1="44" x2="155" y2="44" stroke="var(--ink-3)" strokeWidth="0.4" strokeDasharray="1 2"/>
              <text x="158" y="42" fontFamily="var(--mono)" fontSize="7" letterSpacing="1" fill="var(--ink-2)">CROWN</text>

              <line x1="56" y1="232" x2="6" y2="232" stroke="var(--ink-3)" strokeWidth="0.4" strokeDasharray="1 2"/>
              <text x="4" y="230" textAnchor="end" fontFamily="var(--mono)" fontSize="7" letterSpacing="1" fill="var(--ink-2)">ROOT</text>
            </svg>
          </div>

          <div className="serif" style={{ fontSize: 12, lineHeight: 1.55, color: "var(--ink-2)", fontStyle: "italic" }}>
            Breath gathers in the lower dantian — three fingers beneath the navel. Every form returns there.
          </div>

          <div style={{ marginTop: "auto" }}>
            <div className="hr-soft" style={{ marginBottom: 10 }}/>
            <div className="mono" style={{ fontSize: 9.5, color: "var(--ink-3)", letterSpacing: "0.14em", lineHeight: 1.7 }}>
              <div>TEMPO ······· 30 BPM · 0.5 HZ</div>
              <div>POSTURE ····· UPRIGHT · ROOTED</div>
              <div>GAZE ········· SOFT · MIDDLE DIST.</div>
              <div>AUDIO ········ AMBIENT FIELD</div>
            </div>
          </div>
        </div>
      </div>

      {/* Player */}
      <div style={{ padding: "16px 28px", display: "grid", gridTemplateColumns: "200px 1fr 200px", alignItems: "center", gap: 18, background: "var(--paper)" }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.14em" }}>
          <div style={{ color: "var(--ink)" }}>BRE-01 · TAI CHI</div>
          <div>FORM 01 OF 11</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, justifyContent: "center" }}>
          <button className="btn" style={{ padding: "6px 10px", borderColor: "var(--rule-soft)" }}>↺</button>
          <button className="btn" style={{ padding: "10px 16px", background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}>◌&nbsp;&nbsp;BREATHE</button>
          <button className="btn" style={{ padding: "6px 10px", borderColor: "var(--rule-soft)" }}>↻</button>
        </div>

        <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.14em", textAlign: "right" }}>
          <div>00:24 / 18:00</div>
          <div>NEXT · PART WILD HORSE'S MANE</div>
        </div>
      </div>

      {/* progress bar */}
      <div style={{ height: 3, background: "var(--paper-2)", position: "relative" }}>
        <div style={{ width: "2%", height: 3, background: "var(--bronze)" }}/>
      </div>
    </div>
  );
}

window.PracticeScreen = PracticeScreen;
