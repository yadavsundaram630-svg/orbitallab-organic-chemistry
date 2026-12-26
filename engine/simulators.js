/* =====================================================================
   engine/simulators.js
   All 6 Advanced Concept Simulators (Inline SVG) + Snap-to-Carbon Canvas:
   1. Reaction Energy Curve Explorer (Ea Profile)
   2. Side-by-Side Confusing Reagent Fork View
   3. Poly-Functional Chemo-Selectivity Boss Mode
   4. Electronic Density & Directing Glow Overlay + α-H Counter
   5. Stereochemistry Outcome Tracker
   6. Live Physical Property Trend Sliders
   7. Snap-to-Carbon Skeletal Drawing Canvas
   ===================================================================== */

import { renderBenzeneSVG } from './animations.js';
import { PHYSICAL_TREND_MODELS } from '../data/ranking_pools.js';

export const REAGENT_FORKS = [
  {
    id: 'fork-hx',
    title: 'Alkene + HX / Peroxide Fork',
    substrate: 'CH₃–CH=CH₂ (Propene)',
    branches: [
      { reagent: 'HBr (dark, no peroxide)', product: '2-Bromopropane', rule: 'Markovnikov · C⁺ intermediate', tag: 'pill-teal' },
      { reagent: 'HBr + Peroxide (R₂O₂)', product: '1-Bromopropane', rule: 'Anti-Markovnikov · Free radical', tag: 'pill-amber' },
      { reagent: 'HCl + Peroxide', product: '2-Chloropropane', rule: 'STAYS Markovnikov (Guardrail #1!)', tag: 'pill-rose' },
      { reagent: 'HI + Peroxide', product: '2-Iodopropane', rule: 'STAYS Markovnikov (I• endotherm)', tag: 'pill-rose' }
    ]
  },
  {
    id: 'fork-koh',
    title: 'Alkyl Halide + KOH / AgCN / KCN Fork',
    substrate: 'CH₃CH₂–Br (1° Halide)',
    branches: [
      { reagent: 'aq. KOH, Δ', product: 'CH₃CH₂–OH (ethanol)', rule: 'Substitution (SN2)', tag: 'pill-teal' },
      { reagent: 'alc. KOH, Δ', product: 'CH₂=CH₂ (ethene)', rule: 'Elimination (E2 β-H loss)', tag: 'pill-amber' },
      { reagent: 'KCN (ionic)', product: 'CH₃CH₂–CN (propanenitrile)', rule: 'C-attack (Guardrail #3)', tag: 'pill-green' },
      { reagent: 'AgCN (covalent)', product: 'CH₃CH₂–NC (ethyl isocyanide)', rule: 'N-attack (Guardrail #3!)', tag: 'pill-rose' }
    ]
  },
  {
    id: 'fork-alc-ox',
    title: 'Alcohol Oxidation & Cu/573 K Fork',
    substrate: '1° Alcohol (R–CH₂OH) vs 3° Alcohol',
    branches: [
      { reagent: 'PCC / CH₂Cl₂', product: 'R–CHO (aldehyde)', rule: 'Anhydrous — stops cleanly, spares C=C', tag: 'pill-teal' },
      { reagent: 'CrO₃ / H₂SO₄ or KMnO₄', product: 'R–COOH (carboxylic acid)', rule: 'Aqueous — over-oxidises hydrate', tag: 'pill-amber' },
      { reagent: 'Cu / 573 K on 1° alcohol', product: 'R–CHO + H₂', rule: 'Dehydrogenation (−H₂)', tag: 'pill-green' },
      { reagent: 'Cu / 573 K on 3° alcohol', product: 'Alkene + H₂O', rule: 'Dehydration (Guardrail #6!)', tag: 'pill-rose' }
    ]
  },
  {
    id: 'fork-hydride',
    title: 'Reducing Agent Selectivity Fork',
    substrate: 'Polyfunctional (C=C + –CHO + –COOH + –CONH₂)',
    branches: [
      { reagent: 'NaBH₄ / MeOH', product: '–CHO → –CH₂OH ONLY', rule: 'Leaves C=C, –COOH & –CONH₂ intact!', tag: 'pill-teal' },
      { reagent: 'LiAlH₄ / ether, H₃O⁺', product: '–CHO, –COOH → –CH₂OH; –CONH₂ → –CH₂NH₂', rule: 'Leaves isolated C=C intact (Guardrail #16)', tag: 'pill-amber' },
      { reagent: 'DIBAL-H (−78 °C) / H₃O⁺', product: 'Esters & Nitriles → Aldehyde', rule: 'Partial reduction specialist', tag: 'pill-green' },
      { reagent: 'H₂ / Ni, Δ', product: 'Reduces C=C + C=O together', rule: 'Exhaustive catalytic hydrogenation', tag: 'pill-rose' }
    ]
  },
  {
    id: 'fork-phenol',
    title: 'Phenol Reagent Condition Fork',
    substrate: 'Phenol (C₆H₅OH)',
    branches: [
      { reagent: 'Br₂ / H₂O (polar)', product: '2,4,6-Tribromophenol (white ppt)', rule: 'Guardrail #10: rapid trisubstitution', tag: 'pill-rose' },
      { reagent: 'Br₂ / CS₂ (273 K, non-polar)', product: 'o-/p-Bromophenol (para major)', rule: 'Monobromination only', tag: 'pill-teal' },
      { reagent: 'dil. HNO₃ (298 K)', product: 'o- + p-Nitrophenol', rule: 'Separate by steam distillation (o-volatile!)', tag: 'pill-amber' },
      { reagent: 'conc. HNO₃ + conc. H₂SO₄', product: 'Picric acid (2,4,6-trinitrophenol)', rule: 'Best yield via sulphonation route', tag: 'pill-green' }
    ]
  }
];

export const CHEMO_SELECTIVITY_CASES = [
  {
    id: 'cs-1',
    molecule: 'CH<sub>3</sub>–CO–CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–COOCH<sub>3</sub>',
    groups: ['Ketone (–CO–)', 'Alkene (C=C)', 'Ester (–COOCH₃)'],
    reagent: 'NaBH₄ / MeOH',
    question: 'Which functional group(s) are reduced by NaBH₄?',
    options: ['ONLY Ketone (→ 2° –OH)', 'Ketone AND Ester', 'Ketone AND Alkene', 'All three groups'],
    answer: 0,
    why: 'NaBH₄ reduces ketones/aldehydes cleanly while sparing both isolated C=C alkenes and esters (Guardrail #16).'
  },
  {
    id: 'cs-2',
    molecule: 'HOOC–CH<sub>2</sub>–CH<sub>2</sub>–CO–CH<sub>3</sub>',
    groups: ['Carboxylic Acid (–COOH)', 'Ketone (–CO–)'],
    reagent: 'LiAlH₄ / dry ether, then H₃O⁺',
    question: 'What happens to the molecule with excess LiAlH₄?',
    options: ['BOTH –COOH and –CO– reduce to –OH (diol)', 'ONLY ketone reduces', 'ONLY acid reduces', 'Elimination to alkene'],
    answer: 0,
    why: 'LiAlH₄ is powerful enough to reduce carboxylic acids, esters, amides, aldehydes, and ketones alike!'
  },
  {
    id: 'cs-3',
    molecule: 'CH<sub>3</sub>–CH=CH–CHO (Crotonaldehyde)',
    groups: ['Alkene (C=C)', 'Aldehyde (–CHO)'],
    reagent: 'Tollens’ reagent ([Ag(NH₃)₂]⁺OH⁻)',
    question: 'Which group reacts selectively with Tollens’ reagent?',
    options: ['ONLY –CHO → –COO⁻ + Ag mirror (C=C untouched)', 'ONLY C=C → diol', 'Both –CHO and C=C', 'Neither reacts'],
    answer: 0,
    why: 'Tollens’ reagent is a mild oxidant that oxidises aldehydes to carboxylates without disturbing isolated or conjugated C=C.'
  },
  {
    id: 'cs-4',
    molecule: 'HO–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub>–COCH<sub>3</sub> (4-hydroxyphenylacetone)',
    groups: ['Phenolic –OH', 'Methyl Ketone (–COCH₃)'],
    reagent: 'I₂ / aq. NaOH, Δ (Iodoform)',
    question: 'Which unit produces the bright yellow precipitate?',
    options: ['–COCH₃ cleaves to yellow CHI₃↓', 'Phenolic –OH oxidises to quinone', 'No reaction because of benzene ring', 'White ppt of 2,4,6-triiodo derivative only'],
    answer: 0,
    why: 'Methyl ketone (CH₃CO–) undergoes rapid haloform cleavage giving bright yellow CHI₃ crystals (Guardrail #17).'
  },
  {
    id: 'cs-5',
    molecule: 'CH<sub>3</sub>–CH=CH–CH<sub>2</sub>–CO–CH<sub>3</sub>',
    groups: ['Isolated Alkene (C=C)', 'Methyl Ketone (–COCH₃)'],
    reagent: 'I₂ / aq. NaOH, Δ',
    question: 'Does the separate C=C double bond block the Iodoform test?',
    options: ['NO — still gives positive yellow CHI₃↓!', 'YES — alkene consumes all I₂ and blocks test', 'Only gives positive test with Br₂', 'Gives silver mirror instead'],
    answer: 0,
    why: 'Guardrail #17: An isolated C=C double bond does NOT stop the iodoform test for CH₃CO– / CH₃CH(OH)–.'
  }
];

export const GLOW_BENZENES = [
  { id: 'aniline', name: 'Aniline (–NH₂)', sub: 'NH₂', effect: 'Strong +M (Activating)', glow: 'op', note: 'Electron density surges at ortho & para → electrophile attacks o/p. Trap: strong acid turns it into meta-directing –NH₃⁺ (47% m-nitroaniline!).' },
  { id: 'phenol', name: 'Phenol (–OH)', sub: 'OH', effect: 'Strong +M (Activating)', glow: 'op', note: 'o/p-directing; in water ionises to –O⁻ giving instant 2,4,6-tribromophenol white ppt.' },
  { id: 'chlorobenzene', name: 'Chlorobenzene (–Cl)', sub: 'Cl', effect: 'PARADOX: +M directs / −I controls rate', glow: 'op', note: 'Guardrail #5: o,p-directing (+M) YET deactivating (−I dominates reactivity!).' },
  { id: 'nitrobenzene', name: 'Nitrobenzene (–NO₂)', sub: 'NO₂', effect: 'Strong −M / −I (Deactivating)', glow: 'meta', note: 'Drains e⁻ density strongly from ortho & para (δ+), making meta comparatively less depleted → meta-directing!' },
  { id: 'benzaldehyde', name: 'Benzaldehyde (–CHO)', sub: 'CHO', effect: '−M / −I (Deactivating)', glow: 'meta', note: 'Meta-directing for EAS; fails Friedel-Crafts & Fehling’s test.' }
];

export const STEREO_OUTCOMES = [
  { id: 'sn1', name: 'S<sub>N</sub>1 Solvolysis (chiral 3° R–X)', mech: 'Planar sp² C⁺ intermediate', outcome: 'Racemic (±) mixture (50% R + 50% S)', optical: 'Optically INACTIVE (external compensation)', chiralChange: '1 chiral C → 1 racemic chiral C' },
  { id: 'sn2', name: 'S<sub>N</sub>2 Displacement (chiral 2° R–X)', mech: 'Single concerted 180° backside attack', outcome: '100% Walden Inversion', optical: 'Optically ACTIVE (inverted sign possible)', chiralChange: '1 chiral C → 1 inverted chiral C' },
  { id: 'darzens-alone', name: 'Darzens: SOCl₂ ALONE (chiral 2° R–OH)', mech: 'S<sub>N</sub>i internal return (Guardrail #4)', outcome: 'RETENTION of configuration', optical: 'Optically ACTIVE', chiralChange: 'Same relative configuration kept' },
  { id: 'darzens-py', name: 'Darzens: SOCl₂ + Pyridine (chiral 2° R–OH)', mech: 'S<sub>N</sub>2 backside Cl⁻ attack (Guardrail #4)', outcome: 'INVERSION of configuration', optical: 'Optically ACTIVE', chiralChange: 'Flipped configuration (R ↔ S)' },
  { id: 'syn-add', name: 'Alkene Syn-Addition (H₂/Pd, cold KMnO₄, HBO)', mech: 'Both groups add to SAME π face', outcome: 'cis-2-butene + cold KMnO₄ → MESO-butane-2,3-diol!', optical: 'Meso = Optically INACTIVE (internal POS!)', chiralChange: '0 → 2 chiral centres (meso)' },
  { id: 'anti-add', name: 'Alkene Anti-Addition (Br₂ / CCl₄)', mech: 'Cyclic bromonium ion backside opening', outcome: 'trans-2-butene + Br₂ → MESO; cis-2-butene + Br₂ → Racemic (±)!', optical: 'TA+A = Meso | CA+A = Racemic', chiralChange: 'Mnemonic: C-A-R (Cis+Anti=Racemic)' }
];

/* SVG Reaction Energy Curve Explorer (Ea Profile) */
export function renderEnergyCurveSVG({ mode = 'sn1', subEffect = 'neutral', temp = 50 }) {
  const shift = subEffect === 'edg' ? -18 : subEffect === 'ewg' ? 18 : 0;
  const tempLabel = temp > 70 ? 'High T → favours Thermodynamic (TCP / Elimination)' : temp < 30 ? 'Low T → favours Kinetic (KCP / Lower Ea)' : 'Moderate T → balanced barrier';

  if (mode === 'sn1') {
    const peak1Y = Math.max(22, Math.min(82, 40 + shift));
    const intY = Math.max(58, Math.min(110, 78 + shift));
    const peak2Y = Math.max(36, Math.min(92, 54 + shift * 0.5));
    return `<svg viewBox="0 0 600 220" width="600" height="220" role="img" aria-label="SN1 two-step energy diagram">
      <line x1="56" y1="184" x2="560" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <line x1="56" y1="18" x2="56" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <text x="18" y="102" transform="rotate(-90 18 102)" text-anchor="middle" font-size="11.5" fill="var(--muted)">Potential Energy (kJ/mol)</text>
      <text x="310" y="206" text-anchor="middle" font-size="11.5" fill="var(--muted)">Reaction Coordinate</text>
      <path d="M 76 130 C 120 130, 145 ${peak1Y}, 190 ${peak1Y} C 235 ${peak1Y}, 250 ${intY}, 295 ${intY} C 340 ${intY}, 355 ${peak2Y}, 395 ${peak2Y} C 435 ${peak2Y}, 460 148, 526 148" fill="none" stroke="var(--teal)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="190" cy="${peak1Y}" r="4.5" fill="var(--rose)"/>
      <circle cx="295" cy="${intY}" r="5" fill="var(--amber)"/>
      <circle cx="395" cy="${peak2Y}" r="4.5" fill="var(--teal)"/>
      <text x="190" y="${peak1Y - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--rose)">TS₁ (RDS · Slow)</text>
      <text x="295" y="${intY + 18}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--amber)">Carbocation (C⁺)</text>
      <text x="395" y="${peak2Y - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--teal)">TS₂ (Fast)</text>
      <text x="90" y="120" font-family="var(--font-mono)" font-size="11" fill="var(--text)">R–X</text>
      <text x="500" y="138" font-family="var(--font-mono)" font-size="11" fill="var(--green)">(±) R–OH</text>
      <text x="310" y="16" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">${tempLabel}</text>
    </svg>`;
  }

  if (mode === 'sn2') {
    const peakY = Math.max(24, Math.min(90, 44 + shift * 0.6));
    return `<svg viewBox="0 0 600 220" width="600" height="220" role="img" aria-label="SN2 single-step energy diagram">
      <line x1="56" y1="184" x2="560" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <line x1="56" y1="18" x2="56" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <text x="18" y="102" transform="rotate(-90 18 102)" text-anchor="middle" font-size="11.5" fill="var(--muted)">Potential Energy</text>
      <text x="310" y="206" text-anchor="middle" font-size="11.5" fill="var(--muted)">Reaction Coordinate (1 Concerted Step)</text>
      <path d="M 76 128 C 165 128, 220 ${peakY}, 300 ${peakY} C 380 ${peakY}, 435 152, 526 152" fill="none" stroke="var(--teal)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="300" cy="${peakY}" r="5" fill="var(--rose)"/>
      <text x="300" y="${peakY - 12}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--rose)">[δ− Nu···C···X δ−]‡ (NO intermediate)</text>
      <text x="86" y="116" font-family="var(--font-mono)" font-size="11">R–X + Nu⁻</text>
      <text x="480" y="140" font-family="var(--font-mono)" font-size="11" fill="var(--green)">Inverted R–Nu</text>
      <text x="310" y="16" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">Rate = k[RX][Nu⁻] · ${subEffect === 'edg' ? 'Bulky groups raise steric Ea' : 'Polar aprotic lowers Ea'}</text>
    </svg>`;
  }

  if (mode === 'kcp-tcp') {
    const kPeak = Math.max(42, Math.min(72, 58 - (temp < 40 ? 6 : 0)));
    const tPeak = Math.max(20, Math.min(48, 32));
    return `<svg viewBox="0 0 600 220" width="600" height="220" role="img" aria-label="KCP vs TCP energy diagram">
      <line x1="56" y1="184" x2="560" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <line x1="56" y1="18" x2="56" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
      <text x="310" y="206" text-anchor="middle" font-size="11.5" fill="var(--muted)">KCP (Low T, lower Ea) vs TCP (High T, more stable product)</text>
      <!-- KCP curve (left/amber) -->
      <path d="M 290 120 C 235 120, 210 ${kPeak}, 175 ${kPeak} C 140 ${kPeak}, 125 140, 88 140" fill="none" stroke="var(--amber)" stroke-width="2.8"/>
      <!-- TCP curve (right/teal) -->
      <path d="M 290 120 C 350 120, 380 ${tPeak}, 420 ${tPeak} C 460 ${tPeak}, 480 162, 530 162" fill="none" stroke="var(--teal)" stroke-width="2.8"/>
      <text x="175" y="${kPeak - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--amber)">Lower Ea (KCP)</text>
      <text x="420" y="${tPeak - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--teal)">Higher Ea (TCP)</text>
      <text x="90" y="156" font-size="10.5" fill="var(--amber)">1,2-adduct</text>
      <text x="488" y="176" font-size="10.5" fill="var(--teal)">1,4-adduct (stable)</text>
      <text x="290" y="138" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)">Reactant / Allyl C⁺</text>
      <text x="310" y="16" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">${tempLabel}</text>
    </svg>`;
  }

  // EAS (o/p vs m)
  const opPeak = subEffect === 'edg' ? 38 : subEffect === 'ewg' ? 92 : 60;
  const mPeak = subEffect === 'edg' ? 68 : subEffect === 'ewg' ? 76 : 60;
  return `<svg viewBox="0 0 600 220" width="600" height="220" role="img" aria-label="EAS o/p vs meta energy diagram">
    <line x1="56" y1="184" x2="560" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
    <line x1="56" y1="18" x2="56" y2="184" stroke="var(--border-strong)" stroke-width="1.8"/>
    <text x="310" y="206" text-anchor="middle" font-size="11.5" fill="var(--muted)">EAS Arenium Ion Comparison: o/p (teal) vs meta (rose)</text>
    <path d="M 76 138 C 145 138, 175 ${opPeak}, 235 ${opPeak} C 280 ${opPeak}, 290 95, 325 95 C 365 95, 420 148, 520 148" fill="none" stroke="var(--teal)" stroke-width="2.8"/>
    <path d="M 76 138 C 145 138, 175 ${mPeak}, 235 ${mPeak} C 280 ${mPeak}, 290 118, 325 118 C 365 118, 420 152, 520 152" fill="none" stroke="var(--rose)" stroke-width="2.2" stroke-dasharray="6 4"/>
    <text x="235" y="${Math.min(opPeak, mPeak) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="${opPeak <= mPeak ? 'var(--teal)' : 'var(--rose)'}">${opPeak <= mPeak ? 'o,p-attack wins (lower Ea)' : 'meta-attack wins (less destabilised!)'}</text>
    <text x="310" y="16" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--muted)">${subEffect === 'edg' ? '+M/−OH/−NH₂ strongly stabilises o/p σ-complex' : subEffect === 'ewg' ? '−M/−NO₂ destabilises o/p → meta path wins!' : 'Unsubstituted benzene: equal σ-complex energy'}</text>
  </svg>`;
}

/* Compute dynamic BP, solubility & pKa bars for Live Property Sliders */
export function computePropertyTrends({ carbons = 4, branching = 0, substituent = '-H' }) {
  const baseAlkaneBP = 165 + carbons * 38 - branching * 14;
  const alcoholBP = baseAlkaneBP + 95;
  const aldehydeBP = baseAlkaneBP + 48;
  const acidBP = baseAlkaneBP + 132;
  const sol = Math.max(4, Math.min(100, 100 - (carbons - 1) * 14 + branching * 6));
  const sub = PHYSICAL_TREND_MODELS.substituentPka[substituent] || PHYSICAL_TREND_MODELS.substituentPka['-H'];
  return {
    bars: [
      { label: `Alkane (C${carbons})`, value: baseAlkaneBP, pct: Math.min(100, (baseAlkaneBP / 520) * 100), cls: '' },
      { label: `Aldehyde (C${carbons})`, value: aldehydeBP, pct: Math.min(100, (aldehydeBP / 520) * 100), cls: 'amber' },
      { label: `1° Alcohol (C${carbons})`, value: alcoholBP, pct: Math.min(100, (alcoholBP / 520) * 100), cls: '' },
      { label: `Acid (C${carbons})`, value: acidBP, pct: Math.min(100, (acidBP / 520) * 100), cls: 'green' }
    ],
    solubilityPct: sol,
    phenolPka: sub.phenolPka,
    benzoicPka: sub.benzoicPka,
    dipoleD: sub.dipoleD,
    subLabel: sub.label
  };
}

export function renderGlowPanelSVG(entry) {
  return `<svg viewBox="0 0 220 190" width="210" height="182" aria-label="${entry.name} electron density map">
    ${renderBenzeneSVG({ cx: 110, cy: 96, r: 44, subTop: `–${entry.sub}`, glow: entry.glow, label: entry.effect })}
  </svg>`;
}

/* Skeletal Drawing Canvas Controller (snap-to-grid SVG builder) */
export const SKELETAL_CHALLENGES = [
  { id: 'sk-phenol', name: 'Phenol (C₆H₅OH)', req: { benzene: 1, OH: 1 }, tip: 'Stamp 1 Benzene ring + attach 1 –OH group.' },
  { id: 'sk-salicyl', name: 'Salicylaldehyde', req: { benzene: 1, OH: 1, CHO: 1 }, tip: 'Stamp 1 Benzene ring + 1 –OH + 1 –CHO.' },
  { id: 'sk-aniline', name: 'Aniline (C₆H₅NH₂)', req: { benzene: 1, NH2: 1 }, tip: 'Stamp 1 Benzene ring + 1 –NH₂.' },
  { id: 'sk-pba', name: 'p-Bromonitrobenzene', req: { benzene: 1, Br: 1, NO2: 1 }, tip: 'Stamp 1 Benzene ring + 1 –Br + 1 –NO₂.' },
  { id: 'sk-acetic', name: 'Acetic acid / Alkanoic Acid', req: { single: 1, COOH: 1 }, tip: 'Stamp 1 C–C single bond + 1 –COOH.' }
];
