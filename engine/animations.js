/* =====================================================================
   engine/animations.js
   - Monochrome Lucide-style inline SVG icons (1.75px stroke)
   - Clean 120-degree hexagonal rings & zig-zag skeletal SVGs
   - Animated curved electron-flow arrows (stroke-dashoffset)
   - Bond-break / bond-form & test-tube precipitation animations
   ===================================================================== */

const ICON_PATHS = {
  flask: '<path d="M10 2v7.31l-4.7 7.82A2 2 0 0 0 7 20h10a2 2 0 0 0 1.7-2.87L14 9.31V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><path d="M8.5 14h7"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  chevronRight: '<polyline points="9 18 15 12 9 6"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8" y2="11.01"/><line x1="12" y1="11" x2="12" y2="11.01"/><line x1="16" y1="11" x2="16" y2="11.01"/><line x1="8" y1="15" x2="8" y2="15.01"/><line x1="12" y1="15" x2="12" y2="15.01"/><line x1="16" y1="15" x2="16" y2="15.01"/>',
  pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/>',
  shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z"/>',
  split: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
  hexagon: '<polygon points="12 2.5 20.5 7.5 20.5 16.5 12 21.5 3.5 16.5 3.5 7.5"/>'
};

export function icon(name, cls = 'icon-sm') {
  const path = ICON_PATHS[name] || ICON_PATHS.hexagon;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

/* Regular 120-degree benzene ring helper */
export function benzeneRingPath(cx, cy, r = 34) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    pts.push([+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)]);
  }
  return pts;
}

export function renderBenzeneSVG({ cx = 80, cy = 78, r = 34, subTop = '', subOrtho = '', subPara = '', glow = null, label = '' } = {}) {
  const pts = benzeneRingPath(cx, cy, r);
  const poly = pts.map((p) => p.join(',')).join(' ');
  const inner = [];
  for (let i = 0; i < 6; i += 2) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % 6];
    const mx1 = p1[0] + (cx - p1[0]) * 0.22;
    const my1 = p1[1] + (cy - p1[1]) * 0.22;
    const mx2 = p2[0] + (cx - p2[0]) * 0.22;
    const my2 = p2[1] + (cy - p2[1]) * 0.22;
    inner.push(`<line x1="${mx1.toFixed(1)}" y1="${my1.toFixed(1)}" x2="${mx2.toFixed(1)}" y2="${my2.toFixed(1)}" stroke="currentColor" stroke-width="1.8" />`);
  }
  let glowMarkup = '';
  if (glow === 'op') {
    // High electron density (δ−) at ortho & para
    [1, 3, 5].forEach((idx) => {
      glowMarkup += `<circle cx="${pts[idx][0]}" cy="${pts[idx][1]}" r="10" fill="var(--teal)" fill-opacity="0.28" stroke="var(--teal)" stroke-width="1.2"/>
      <text x="${pts[idx][0]}" y="${pts[idx][1] + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--teal)">δ−</text>`;
    });
  } else if (glow === 'meta') {
    // δ+ at ortho & para, meta comparatively less depleted
    [1, 3, 5].forEach((idx) => {
      glowMarkup += `<circle cx="${pts[idx][0]}" cy="${pts[idx][1]}" r="10" fill="var(--rose)" fill-opacity="0.22" stroke="var(--rose)" stroke-width="1.2"/>
      <text x="${pts[idx][0]}" y="${pts[idx][1] + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--rose)">δ+</text>`;
    });
    [2, 4].forEach((idx) => {
      glowMarkup += `<circle cx="${pts[idx][0]}" cy="${pts[idx][1]}" r="8" fill="var(--green)" fill-opacity="0.2" stroke="var(--green)" stroke-width="1"/>
      <text x="${pts[idx][0]}" y="${pts[idx][1] + 3}" text-anchor="middle" font-size="8" font-weight="700" fill="var(--green)">m</text>`;
    });
  }
  const topBond = subTop ? `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[0][0]}" y2="${pts[0][1] - 20}" stroke="currentColor" stroke-width="2"/><text x="${pts[0][0]}" y="${pts[0][1] - 26}" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="600" fill="var(--teal)">${subTop}</text>` : '';
  const orthoBond = subOrtho ? `<line x1="${pts[1][0]}" y1="${pts[1][1]}" x2="${pts[1][0] + 17}" y2="${pts[1][1] - 9}" stroke="currentColor" stroke-width="2"/><text x="${pts[1][0] + 22}" y="${pts[1][1] - 8}" text-anchor="start" font-family="var(--font-mono)" font-size="12" font-weight="600" fill="var(--amber)">${subOrtho}</text>` : '';
  const paraBond = subPara ? `<line x1="${pts[3][0]}" y1="${pts[3][1]}" x2="${pts[3][0]}" y2="${pts[3][1] + 18}" stroke="currentColor" stroke-width="2"/><text x="${pts[3][0]}" y="${pts[3][1] + 32}" text-anchor="middle" font-family="var(--font-mono)" font-size="12" font-weight="600" fill="var(--teal)">${subPara}</text>` : '';
  const labelSvg = label ? `<text x="${cx}" y="${cy + r + 48}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--muted)">${label}</text>` : '';
  return `<polygon points="${poly}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${inner.join('')}${glowMarkup}${topBond}${orthoBond}${paraBond}${labelSvg}`;
}

/* Clean Reaction Stage SVG with straight arrow + conditions strictly above/below */
export function renderReactionStageSVG({ substrate, reagent, condition = '', product, arrowColor = 'var(--teal)', animated = true }) {
  const s = String(substrate || '').replace(/<[^>]+>/g, '');
  const r = String(reagent || '').replace(/<[^>]+>/g, '');
  const c = String(condition || '').replace(/<[^>]+>/g, '');
  const p = String(product || '?').replace(/<[^>]+>/g, '');
  const truncate = (t, max) => (t.length > max ? t.slice(0, max - 1) + '…' : t);

  const curveArrow = animated
    ? `<path d="M 118 46 Q 220 14 316 46" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 3" class="curved-arrow" marker-end="url(#ah-amber)"/>`
    : '';

  return `<svg viewBox="0 0 640 148" width="640" height="148" role="img" aria-label="${truncate(s, 40)} reacts with ${truncate(r, 40)}">
    <defs>
      <marker id="ah-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="${arrowColor}"/>
      </marker>
      <marker id="ah-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)"/>
      </marker>
    </defs>
    <!-- Substrate Box -->
    <rect x="14" y="42" width="186" height="62" rx="10" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
    <text x="107" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">SUBSTRATE</text>
    <text x="107" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="600" fill="var(--text)">${escapeXml(truncate(s, 23))}</text>

    <!-- Straight Reaction Arrow with Conditions Above & Below -->
    <line x1="210" y1="73" x2="424" y2="73" stroke="${arrowColor}" stroke-width="2.2" marker-end="url(#ah-teal)"/>
    <text x="317" y="61" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="var(--teal)">${escapeXml(truncate(r, 30))}</text>
    <text x="317" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${escapeXml(truncate(c, 34))}</text>
    ${curveArrow}

    <!-- Product Box -->
    <rect x="438" y="42" width="188" height="62" rx="10" fill="var(--surface)" stroke="${p === '?' ? 'var(--teal)' : 'var(--border-strong)'}" stroke-width="1.5" ${p === '?' ? 'stroke-dasharray="5 3"' : ''}/>
    <text x="532" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">PRODUCT</text>
    <text x="532" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="600" fill="${p === '?' ? 'var(--teal)' : 'var(--text)'}">${escapeXml(truncate(p, 23))}</text>
  </svg>`;
}

/* Mechanism Step Animated SVG (electron flow, carbocation, SN2 TS, carbene, EAS) */
export function renderMechanismSVG(svgType = 'carbocation') {
  const defs = `<defs>
    <marker id="m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)"/>
    </marker>
    <marker id="m-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)"/>
    </marker>
  </defs>`;

  if (svgType === 'sn2ts') {
    return `<svg viewBox="0 0 560 150" width="560" height="150">${defs}
      <text x="72" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="15" font-weight="700" fill="var(--teal)">HO⁻</text>
      <path d="M 96 66 Q 152 38 202 68" fill="none" stroke="var(--amber)" stroke-width="2" class="curved-arrow" marker-end="url(#m-arr)"/>
      <line x1="108" y1="75" x2="210" y2="75" stroke="var(--teal)" stroke-width="2" class="bond-form"/>
      <text x="230" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="var(--text)">C</text>
      <line x1="230" y1="62" x2="230" y2="28" stroke="currentColor" stroke-width="2"/>
      <text x="230" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text)">H</text>
      <line x1="230" y1="90" x2="230" y2="124" stroke="currentColor" stroke-width="2"/>
      <text x="230" y="138" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text)">R</text>
      <line x1="248" y1="75" x2="342" y2="75" stroke="var(--rose)" stroke-width="2" class="bond-break"/>
      <text x="364" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="15" font-weight="700" fill="var(--rose)">Br</text>
      <text x="462" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="var(--teal)">Trigonal Bipyramidal TS</text>
      <text x="462" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">180° Walden Inversion</text>
      <text x="230" y="45" text-anchor="start" dx="12" font-family="var(--font-mono)" font-size="10" fill="var(--muted)">[δ− HO···C···Br δ−]‡</text>
    </svg>`;
  }

  if (svgType === 'carbocation' || svgType === 'racemic') {
    return `<svg viewBox="0 0 560 150" width="560" height="150">${defs}
      <circle cx="280" cy="75" r="22" fill="var(--teal-tint)" stroke="var(--teal)" stroke-width="1.8"/>
      <text x="280" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="16" font-weight="700" fill="var(--teal)">C⁺</text>
      <line x1="280" y1="53" x2="280" y2="24" stroke="currentColor" stroke-width="2"/>
      <text x="280" y="17" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text)">CH₃</text>
      <line x1="262" y1="88" x2="228" y2="112" stroke="currentColor" stroke-width="2"/>
      <text x="210" y="122" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text)">CH₃</text>
      <line x1="298" y1="88" x2="332" y2="112" stroke="currentColor" stroke-width="2"/>
      <text x="350" y="122" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text)">CH₃</text>
      <path d="M 104 60 Q 170 42 252 68" fill="none" stroke="var(--amber)" stroke-width="2" class="curved-arrow" marker-end="url(#m-arr)"/>
      <text x="80" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="600" fill="var(--teal)">50% Front</text>
      <path d="M 456 60 Q 390 42 308 68" fill="none" stroke="var(--amber)" stroke-width="2" class="curved-arrow" marker-end="url(#m-arr)"/>
      <text x="480" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="600" fill="var(--teal)">50% Back</text>
      <text x="280" y="144" text-anchor="middle" font-size="11.5" fill="var(--muted)">Planar sp² (120°) empty p-orbital → Racemic (±) Attack</text>
    </svg>`;
  }

  if (svgType === 'carbene' || svgType === 'salicyl') {
    return `<svg viewBox="0 0 560 156" width="560" height="156">${defs}
      <g transform="translate(26,0)">${renderBenzeneSVG({ cx: 90, cy: 84, r: 36, subTop: 'O⁻Na⁺', glow: 'op' })}</g>
      <line x1="190" y1="84" x2="320" y2="84" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#m-teal)"/>
      <text x="255" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="700" fill="var(--amber)">:CCl₂ (neutral)</text>
      <text x="255" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">OH⁻ / Δ, then H⁺</text>
      <g transform="translate(344,0)">${renderBenzeneSVG({ cx: 90, cy: 84, r: 36, subTop: 'OH', subOrtho: 'CHO', label: 'Salicylaldehyde (o-major)' })}</g>
    </svg>`;
  }

  if (svgType === 'eas1' || svgType === 'eas2' || svgType === 'eas3') {
    const glow = svgType === 'eas2' ? 'op' : null;
    return `<svg viewBox="0 0 560 156" width="560" height="156">${defs}
      <g transform="translate(30,0)">${renderBenzeneSVG({ cx: 88, cy: 84, r: 36, glow, label: svgType === 'eas2' ? 'σ-complex (RDS)' : 'Benzene (6π)' })}</g>
      <line x1="192" y1="84" x2="322" y2="84" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#m-teal)"/>
      <text x="257" y="71" text-anchor="middle" font-family="var(--font-mono)" font-size="12" font-weight="700" fill="var(--amber)">NO₂⁺ (Nitronium)</text>
      <text x="257" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">HNO₃ + H₂SO₄</text>
      <g transform="translate(346,0)">${renderBenzeneSVG({ cx: 88, cy: 84, r: 36, subTop: svgType === 'eas3' ? 'NO₂' : 'H / NO₂', label: svgType === 'eas3' ? 'Nitrobenzene (6π restored)' : 'Arenium Ion' })}</g>
    </svg>`;
  }

  /* Generic Enolate / Aldol electron flow */
  return `<svg viewBox="0 0 560 148" width="560" height="148">${defs}
    <text x="95" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="14" font-weight="700" fill="var(--amber)">⁻CH₂–CHO</text>
    <path d="M 142 64 Q 210 26 286 64" fill="none" stroke="var(--amber)" stroke-width="2" class="curved-arrow" marker-end="url(#m-arr)"/>
    <text x="318" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="14" font-weight="700" fill="var(--text)">CH₃–CH=O</text>
    <line x1="378" y1="79" x2="424" y2="79" stroke="var(--teal)" stroke-width="2" marker-end="url(#m-teal)"/>
    <text x="494" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="12.5" font-weight="700" fill="var(--teal)">3-Hydroxybutanal</text>
    <text x="494" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">→ Δ: But-2-enal</text>
  </svg>`;
}

/* Interactive Test Tube Reaction Animation (POC Lab) */
export function renderTestTubeSVG({ liquidColor = '#CBD5E1', pptColor = null, label = 'Sample', effervescence = false, mirror = false }) {
  const ppt = pptColor ? `<ellipse cx="60" cy="116" rx="18" ry="8" fill="${pptColor}" class="ppt-settle"/>` : '';
  const bubbles = effervescence
    ? `<circle cx="52" cy="88" r="3" fill="#fff" opacity="0.85"/><circle cx="64" cy="76" r="2.5" fill="#fff" opacity="0.85"/><circle cx="58" cy="64" r="3" fill="#fff" opacity="0.7"/>`
    : '';
  const mirrorStroke = mirror ? `<rect x="40" y="54" width="40" height="72" rx="20" fill="url(#silverGrad)" opacity="0.65"/>` : '';

  return `<svg viewBox="0 0 120 156" width="96" height="125" aria-label="${escapeXml(label)} test tube">
    <defs>
      <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748B"/>
        <stop offset="45%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect x="35" y="12" width="50" height="6" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M 40 18 L 40 108 A 20 20 0 0 0 80 108 L 80 18" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M 41 64 L 41 108 A 19 19 0 0 0 79 108 L 79 64 Z" fill="${liquidColor}" opacity="0.78"/>
    ${mirrorStroke}${ppt}${bubbles}
    <text x="60" y="148" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)">${escapeXml(label)}</text>
  </svg>`;
}

export function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
