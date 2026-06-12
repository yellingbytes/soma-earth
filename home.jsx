// home.jsx — Ritual entry point

function HomeScreen() {
  // dawn / breath / quiet observatory
  return (
    <div className="soma grain" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--paper)" }}>
      <Chrome active="Home" />

      {/* Hero */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1.1fr 1fr", padding: "44px 28px 28px 28px", gap: 28 }}>

        {/* LEFT — situated welcome */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingTop: 8 }}>
          <div>
            <div className="tag tag-bronze" style={{ marginBottom: 18 }}>◌ Volume IV · Field Entry №&nbsp;138</div>
            <div className="serif" style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ink-2)", maxWidth: 240 }}>
              You are entering The Vitality Archive — a living atlas of how civilizations have learned to inhabit a body.
            </div>
          </div>

          <div>
            <div className="hr-dot" style={{ marginBottom: 14 }} />
            <div className="tag" style={{ marginBottom: 10 }}>Today's drift</div>
            <div className="serif" style={{ fontSize: 18, lineHeight: 1.35, color: "var(--ink)", marginBottom: 18 }}>
              The body keeps a calendar older than the one in the wall.
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.14em" }}>
              — DAWN OBSERVATION · 06:14 LOCAL
            </div>
          </div>
        </div>

        {/* CENTER — invitation */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ color: "var(--bronze)", marginBottom: 26 }}>
            <GlyphRings size={140} count={6} stroke="var(--bronze)" />
          </div>
          <div className="tag tag-bronze" style={{ marginBottom: 22 }}>◉ A QUIET QUESTION</div>
          <h1 className="serif" style={{
            fontSize: 64, lineHeight: 1.05, fontWeight: 380,
            margin: 0, color: "var(--ink)", letterSpacing: "-0.012em",
            textWrap: "balance", fontFamily: "Caveat"
          }}>
            How is your body<br />
            <span style={{ fontStyle: "italic", color: "var(--ink-2)" }}>today</span>?
          </h1>
          <div className="serif" style={{ marginTop: 26, fontSize: 14, color: "var(--ink-3)", maxWidth: 360, lineHeight: 1.55 }}>
            Six civilizations have an answer for that.
            Pause before you choose.
          </div>

          <div style={{ marginTop: 36, display: "flex", gap: 10 }}>
            <button className="btn" style={{ background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}>◌ Begin · 3 min breath</button>
            <button className="btn">Wander the atlas</button>
          </div>
        </div>

        {/* RIGHT — almanac */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingTop: 8 }}>
          <div>
            <div className="tag" style={{ marginBottom: 10 }}>Almanac · 25 May 2026</div>
            <div className="serif" style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ink-2)" }}>
              Quarter moon. Long light. Practitioners in 14 timezones are presently moving with you.
            </div>
          </div>

          <div>
            <div className="hr-soft" style={{ marginBottom: 14 }} />
            <div className="tag" style={{ marginBottom: 14 }}>Field broadcast</div>
            <div style={{ display: "grid", gap: 10 }}>
              {[
              ["KYOTO", "06:14", "Radio Taisō · municipal"],
              ["ADDIS", "08:14", "Eskista · wedding circle"],
              ["LISBON", "06:14", "Capoeira · open roda"]].
              map(([city, t, p]) =>
              <div key={city} className="mono" style={{ display: "grid", gridTemplateColumns: "56px 44px 1fr", fontSize: 10, letterSpacing: "0.12em", color: "var(--ink-2)" }}>
                  <span className="bronze">◉ {city}</span><span>{t}</span><span style={{ color: "var(--ink-3)" }}>{p}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Featured row */}
      <div style={{ padding: "0 28px 22px 28px" }}>
        <div className="hr" style={{ marginBottom: 18 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
          <div className="tag tag-strong">◌ This week in the archive</div>
          <div className="tag">003 / 138 entries</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
          {[
          { id: "BRE-01", name: "Tai Chi", sub: "China · breath + flow", glyph: <GlyphFlow size={90} stroke="var(--ink-2)" /> },
          { id: "RIT-01", name: "Sufi Whirling", sub: "Anatolia · trance rotation", glyph: <GlyphWhirl size={90} stroke="var(--ink-2)" /> },
          { id: "RHY-02", name: "Eskista", sub: "Ethiopia · shoulder rhythm", glyph: <GlyphPulse size={120} stroke="var(--ink-2)" /> }].
          map((it) =>
          <div key={it.id} style={{ border: "1px solid var(--rule-soft)", padding: 16, background: "var(--mineral)", display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center" }}>
              <div style={{ width: 90, height: 90, display: "flex", alignItems: "center", justifyContent: "center" }}>{it.glyph}</div>
              <div>
                <div className="mono" style={{ fontSize: 10, color: "var(--bronze)", letterSpacing: "0.16em" }}>{it.id}</div>
                <div className="serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 4 }}>{it.name}</div>
                <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 6 }}>{it.sub}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <MetaStrip />
    </div>);

}

window.HomeScreen = HomeScreen;