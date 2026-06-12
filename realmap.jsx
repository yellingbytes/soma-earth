// realmap.jsx — Leaflet-backed world map. Replaces the SVG atlas.
// Free Carto basemap tiles (no token needed). Each practice is marked
// at its birth region with a family-glyph pin and tiny ID label.

const TILE_STYLES = {
  light: {
    url: "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png",
    attribution: "© OpenStreetMap · © CARTO",
    subdomains: "abcd",
  },
  labels: {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attribution: "© OpenStreetMap · © CARTO",
    subdomains: "abcd",
  },
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
    attribution: "© OpenStreetMap · © CARTO",
    subdomains: "abcd",
  },
  voyager: {
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png",
    attribution: "© OpenStreetMap · © CARTO",
    subdomains: "abcd",
  },
};

function makePinIcon({ glyph, color, id, showLabel, highlighted }) {
  if (!window.L) return null;
  const size = highlighted ? 30 : 22;
  const ring = highlighted ? `<circle cx='${size/2}' cy='${size/2}' r='${size/2-1}' fill='none' stroke='${color}' stroke-width='0.6' stroke-dasharray='1 2'/>` : "";
  // outer SVG circle + glyph
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>
      ${ring}
      <circle cx='${size/2}' cy='${size/2}' r='${size/2 - 4}' fill='none' stroke='${color}' stroke-width='0.7' opacity='0.6'/>
      <circle cx='${size/2}' cy='${size/2}' r='2.4' fill='${color}'/>
    </svg>`;
  const html = `
    <div class="sm-pin" style="--pin-color:${color}">
      <div class="sm-pin-mark" style="width:${size}px;height:${size}px;">${svg}</div>
      ${showLabel ? `
        <div class="sm-pin-label">
          <div class="sm-pin-id">${id}</div>
        </div>
      ` : ""}
    </div>`;
  return window.L.divIcon({
    html,
    className: "sm-pin-wrap",
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
  });
}

function RealMap({
  style       = "light",
  highlight   = null,
  zoom        = 1.6,
  center      = [25, 18],
  interactive = false,
  showLabels  = true,
  showTrajectories = false,
  height      = "100%",
  minimal     = false,
}) {
  const ref = React.useRef(null);
  const mapRef = React.useRef(null);
  const tileRef = React.useRef(null);
  const layerRef = React.useRef(null);

  // Initial mount
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const L = window.L;
    const map = L.map(ref.current, {
      zoomControl: false,
      attributionControl: !minimal,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      dragging: interactive,
      touchZoom: interactive,
      boxZoom: false,
      keyboard: false,
      worldCopyJump: false,
      minZoom: 1,
      maxZoom: 6,
    });
    map.setView(center, zoom);
    mapRef.current = map;

    const tile = TILE_STYLES[style] || TILE_STYLES.light;
    tileRef.current = L.tileLayer(tile.url, {
      attribution: tile.attribution,
      subdomains: tile.subdomains,
      noWrap: true,
      detectRetina: true,
      opacity: 0.85,
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);

    return () => { map.remove(); };
    // eslint-disable-next-line
  }, []);

  // Update tile style
  React.useEffect(() => {
    if (!mapRef.current || !window.L) return;
    const L = window.L;
    if (tileRef.current) mapRef.current.removeLayer(tileRef.current);
    const tile = TILE_STYLES[style] || TILE_STYLES.light;
    tileRef.current = L.tileLayer(tile.url, {
      attribution: tile.attribution,
      subdomains: tile.subdomains,
      noWrap: true,
      detectRetina: true,
      opacity: 0.85,
    }).addTo(mapRef.current);
  }, [style]);

  // Rebuild markers when relevant inputs change
  React.useEffect(() => {
    if (!mapRef.current || !window.L || !layerRef.current) return;
    const L = window.L;
    layerRef.current.clearLayers();

    // Trajectories — lineages of contact (optional)
    if (showTrajectories) {
      const lineages = [
        ["BRE-01", "RHY-01"],   // Tai Chi → Radio Taisō
        ["BRE-03", "MOB-01"],   // Yoga → Ruesi Dat Ton
        ["BRE-03", "BRE-01"],   // Yoga → Tai Chi (philosophical contact)
        ["RHY-03", "FLO-01"],   // West African → Capoeira (diaspora)
        ["MOB-02", "GRO-02"],   // Swedish Gymn → Nordic Walking
        ["BRE-03", "RIT-01"],   // Yoga → Sufi
      ];
      const lookup = Object.fromEntries(ARCHIVE.map(a => [a.id, a.coords]));
      lineages.forEach(([a, b]) => {
        if (lookup[a] && lookup[b]) {
          L.polyline([lookup[a], lookup[b]], {
            color: "#8a6a3a",
            weight: 0.7,
            opacity: 0.5,
            dashArray: "2 4",
          }).addTo(layerRef.current);
        }
      });
    }

    // Markers
    ARCHIVE.forEach(p => {
      const fam = FAMILIES[p.practice];
      // Resolve CSS var → hex-ish for SVG marker — fall back to the var() string
      const colorMap = {
        BRE: "#3f5a6b", RHY: "#a45c32", FLO: "#566b4a", RIT: "#8d3f30",
        MOB: "#b9863e", GRO: "#8a6a3a", COL: "#a08b6c", HEA: "#566b4a",
        END: "#3a322a", BAL: "#3f5a6b",
      };
      const color = colorMap[p.practice] || "#1c1813";

      const icon = makePinIcon({
        glyph: fam.glyph,
        color,
        id: p.id,
        showLabel: showLabels,
        highlighted: highlight === p.id,
      });

      const m = L.marker(p.coords, { icon, riseOnHover: true }).addTo(layerRef.current);
      m.bindTooltip(`<div class='sm-tip'>
        <div class='sm-tip-id'>${p.id}</div>
        <div class='sm-tip-name'>${p.name}</div>
        <div class='sm-tip-meta'>${p.region.toUpperCase()} · ${p.mechanism}</div>
      </div>`, {
        direction: "top",
        offset: [0, -8],
        opacity: 1,
        className: "sm-tip-wrap",
      });
    });
  }, [style, highlight, showLabels, showTrajectories]);

  return (
    <div style={{ position: "relative", width: "100%", height }}>
      <div ref={ref} style={{ position: "absolute", inset: 0, background: "var(--mineral)" }}/>
    </div>
  );
}

window.RealMap = RealMap;
