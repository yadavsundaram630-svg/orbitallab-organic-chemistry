/* =====================================================================
   engine/labChamber.js
   Animated SVG Visual Lab Chamber (Beaker / RB Flask / Test Tube)
   Shows real physical transformations:
     - Liquid color transition (Before → During → After)
     - Rising gas bubbles with floating labels (CO₂↑, H₂↑, N₂↑, SO₂↑, HCl↑)
     - Settling precipitate particles (↓) & turbidity clouding
     - Shiny metallic silver mirror (Tollens')
     - Smell / vapor / temperature chips
     - By-product / leaving group drift chip
   Plus "Observation Se Pehchano" (Lab Observation Filter) catalog!
   ===================================================================== */

export const LAB_PRESETS = [
  {
    id: 'tollens', name: 'Tollens’ Silver Mirror', vessel: 'tube',
    beforeColor: '#CBD5E1', afterColor: '#94A3B8', mirror: true,
    ppt: null, gas: null, smell: 'Ammoniacal', temp: 'Warm water bath',
    byproduct: 'Ag↓ mirror + H₂O', obsTags: ['silver'],
    obsText: 'Shiny metallic silver mirror coats inner walls (RCHO, ArCHO, HCOOH, reducing sugars).',
    cardIds: ['u20-tollens-fehling', 'u19-sugars-anomers']
  },
  {
    id: 'fehling', name: 'Fehling’s Test', vessel: 'tube',
    beforeColor: '#2563EB', afterColor: '#60A5FA', ppt: '#DC2626', pptLabel: 'Cu₂O↓',
    gas: null, smell: 'Mild', temp: 'Boil gently',
    byproduct: 'Cu₂O↓ brick-red', obsTags: ['red'],
    obsText: 'Deep blue Cu²⁺ turns into brick-red Cu₂O precipitate (aliphatic RCHO & HCOOH only — PhCHO fails!).',
    cardIds: ['u20-tollens-fehling']
  },
  {
    id: 'iodoform', name: 'Iodoform (Haloform) Test', vessel: 'tube',
    beforeColor: '#FDE68A', afterColor: '#FEF9C3', ppt: '#EAB308', pptLabel: 'CHI₃↓',
    gas: null, smell: 'Antiseptic smell', temp: 'Warm 333 K',
    byproduct: 'CHI₃↓ + RCOONa', obsTags: ['yellow', 'smell'],
    obsText: 'Pale yellow I₂/NaOH yields bright yellow CHI₃ crystals with antiseptic odour (CH₃CO– / CH₃CH(OH)–).',
    cardIds: ['u20-iodoform']
  },
  {
    id: 'br2water', name: 'Bromine Water (Unsaturation)', vessel: 'tube',
    beforeColor: '#C2410C', afterColor: '#F1F5F9', ppt: null,
    gas: null, smell: 'Pungent fades', temp: 'Room temp',
    byproduct: 'Vic-dibromide', obsTags: ['colorless'],
    obsText: 'Reddish-brown Br₂ water rapidly decolourises to colourless (C=C / C≡C unsaturation).',
    cardIds: ['u15-ozonolysis', 'u15-peroxide']
  },
  {
    id: 'phenol_br2', name: 'Phenol + Br₂ / H₂O', vessel: 'flask',
    beforeColor: '#D97706', afterColor: '#F8FAFC', ppt: '#FFFFFF', pptLabel: '2,4,6-TBP↓',
    gas: 'HBr↑', smell: 'Phenolic', temp: 'Room temp',
    byproduct: '3 HBr↑ + white ppt', obsTags: ['white', 'colorless', 'gas'],
    obsText: 'Brown Br₂ turns colourless with dense white precipitate of 2,4,6-tribromophenol.',
    cardIds: ['u17-phenol-br2']
  },
  {
    id: 'aniline_br2', name: 'Aniline + Br₂ / H₂O', vessel: 'flask',
    beforeColor: '#D97706', afterColor: '#F8FAFC', ppt: '#FFFFFF', pptLabel: '2,4,6-TBA↓',
    gas: 'HBr↑', smell: 'Fishy fades', temp: 'Room temp',
    byproduct: '3 HBr↑ + white ppt', obsTags: ['white', 'colorless'],
    obsText: 'Immediate white precipitate of 2,4,6-tribromoaniline in polar water.',
    cardIds: ['u18-aniline-nitration']
  },
  {
    id: 'baeyer', name: 'Baeyer’s Test (Cold KMnO₄)', vessel: 'tube',
    beforeColor: '#9333EA', afterColor: '#F1F5F9', ppt: '#78350F', pptLabel: 'MnO₂↓',
    gas: null, smell: 'Odourless', temp: 'Cold / dil.',
    byproduct: 'MnO₂↓ brown', obsTags: ['colorless', 'red'],
    obsText: 'Purple KMnO₄ fades to colourless leaving a brown MnO₂ precipitate (syn-diol formed).',
    cardIds: ['u15-hydration-hbo']
  },
  {
    id: 'fecl3', name: 'Neutral FeCl₃ (Phenol)', vessel: 'tube',
    beforeColor: '#F59E0B', afterColor: '#6D28D9', ppt: null,
    gas: null, smell: 'Phenolic', temp: 'Room temp',
    byproduct: 'HCl', obsTags: ['violet'],
    obsText: 'Amber FeCl₃ turns intense violet/purple complex with phenols & enols.',
    cardIds: ['u17-reimer-tiemann', 'u17-kolbe-schmidt']
  },
  {
    id: 'azodye', name: 'Azo Dye Coupling (β-Naphthol)', vessel: 'beaker',
    beforeColor: '#FEF3C7', afterColor: '#EA580C', ppt: '#DC2626', pptLabel: 'Azo Dye↓',
    gas: null, smell: 'Mild', temp: 'Ice bath 0–5°C',
    byproduct: 'NaCl + H₂O', obsTags: ['red'],
    obsText: 'Brilliant orange-red azo dye precipitate confirms 1° aromatic amine (yellow with aniline at pH 4–5).',
    cardIds: ['u18-diazonium']
  },
  {
    id: 'lassaigne_ns', name: 'Lassaigne N + S (Blood-Red)', vessel: 'tube',
    beforeColor: '#FBBF24', afterColor: '#B91C1C', ppt: null,
    gas: null, smell: 'Odourless', temp: 'Room temp',
    byproduct: '[Fe(SCN)]²⁺', obsTags: ['violet', 'red'],
    obsText: 'Standard fusion forms NaSCN → deep blood-red [Fe(SCN)]²⁺ with Fe³⁺!',
    cardIds: ['u20-lassaigne']
  },
  {
    id: 'lassaigne_n', name: 'Lassaigne N (Prussian Blue)', vessel: 'tube',
    beforeColor: '#E2E8F0', afterColor: '#1D4ED8', ppt: '#1E3A8A', pptLabel: 'Prussian Blue↓',
    gas: null, smell: 'Odourless', temp: 'Warm + H₂SO₄',
    byproduct: 'Fe₄[Fe(CN)₆]₃', obsTags: ['violet'],
    obsText: 'Intense Prussian blue colour confirms nitrogen alone (NaCN path).',
    cardIds: ['u20-lassaigne', 'u13-quant-formulas']
  },
  {
    id: 'lassaigne_s', name: 'Lassaigne S (Nitroprusside / PbS)', vessel: 'tube',
    beforeColor: '#FDE68A', afterColor: '#7E22CE', ppt: '#18181B', pptLabel: 'PbS↓',
    gas: null, smell: 'Rotten egg (trace)', temp: 'Room temp',
    byproduct: 'Na₂SO₄ / PbS↓', obsTags: ['violet', 'smell'],
    obsText: 'Violet [Fe(CN)₅NOS]⁴⁻ with nitroprusside, or black PbS precipitate with lead acetate.',
    cardIds: ['u20-lassaigne']
  },
  {
    id: 'lucas_3', name: 'Lucas Test (3° Instant Cloud)', vessel: 'tube',
    beforeColor: '#F1F5F9', afterColor: '#CBD5E1', ppt: '#E2E8F0', pptLabel: 'R–Cl cloud',
    turbid: true, gas: null, smell: 'Sharp HCl', temp: 'Room temp (instant)',
    byproduct: 'H₂O + R–Cl', obsTags: ['white'],
    obsText: '3° alcohol (plus allyl/benzyl 1°!) turns instantly milky/turbid; 2° takes ~5 min; 1° needs heating.',
    cardIds: ['u20-lucas', 'u16-vinyl-allyl-benzyl']
  },
  {
    id: 'nahco3', name: 'NaHCO₃ Effervescence (–COOH)', vessel: 'tube',
    beforeColor: '#F1F5F9', afterColor: '#E0F2FE', ppt: null,
    gas: 'CO₂↑', smell: 'Odourless', temp: 'Room temp',
    byproduct: 'CO₂↑ + H₂O', obsTags: ['gas'],
    obsText: 'Brisk CO₂ bubbles rising instantly confirm carboxylic acid (phenol is too weak to fizz!).',
    cardIds: ['u17-hvz-decarb']
  },
  {
    id: 'dnp', name: '2,4-DNP (Brady’s Reagent)', vessel: 'tube',
    beforeColor: '#FDBA74', afterColor: '#FB923C', ppt: '#EA580C', pptLabel: 'Hydrazone↓',
    gas: null, smell: 'Mild', temp: 'Room temp / warm',
    byproduct: 'H₂O', obsTags: ['yellow', 'red'],
    obsText: 'Yellow to orange-red crystalline hydrazone precipitate confirms any aldehyde or ketone (>C=O).',
    cardIds: ['u17-aldol-cannizzaro']
  },
  {
    id: 'schiff', name: 'Schiff’s Test (–CHO)', vessel: 'tube',
    beforeColor: '#F8FAFC', afterColor: '#DB2777', ppt: null,
    gas: null, smell: 'SO₂ faint', temp: 'Room temp',
    byproduct: 'Magenta adduct', obsTags: ['violet'],
    obsText: 'Colourless Schiff reagent turns bright pink/magenta with aldehydes (glucose gives NEGATIVE!).',
    cardIds: ['u20-tollens-fehling', 'u19-glucose-rxns']
  },
  {
    id: 'carbylamine', name: 'Carbylamine Test (1° Amine)', vessel: 'flask',
    beforeColor: '#F1F5F9', afterColor: '#CCFBF1', ppt: null,
    gas: 'R–NC↑', smell: 'Foul pungent odour', temp: 'Warm gently',
    byproduct: '3 KCl + 3 H₂O', obsTags: ['smell', 'gas'],
    obsText: 'Extremely foul isocyanide vapour confirms 1° aliphatic or aromatic amine.',
    cardIds: ['u20-hinsberg-carbyl']
  },
  {
    id: 'ester', name: 'Esterification (RCOOH + ROH)', vessel: 'flask',
    beforeColor: '#FEF3C7', afterColor: '#FDE68A', ppt: null,
    gas: null, smell: 'Fruity sweet smell', temp: 'Conc. H₂SO₄, warm',
    byproduct: 'H₂O', obsTags: ['smell'],
    obsText: 'Pleasant fruity ester aroma forms gently in acid-catalysed equilibrium.',
    cardIds: ['u17-oxidants']
  },
  {
    id: 'darzens', name: 'Darzens (R–OH + SOCl₂)', vessel: 'flask',
    beforeColor: '#F1F5F9', afterColor: '#E2E8F0', ppt: null,
    gas: 'SO₂↑ HCl↑', smell: 'Pungent fumes', temp: 'Reflux gently',
    byproduct: 'SO₂↑ + HCl↑ escape', obsTags: ['gas'],
    obsText: 'Purest alkyl chloride — both by-products are gases that automatically escape!',
    cardIds: ['u16-darzens']
  },
  {
    id: 'diazonium', name: 'Diazotisation (Aniline + HNO₂)', vessel: 'beaker',
    beforeColor: '#FEF3C7', afterColor: '#DBEAFE', ppt: null,
    gas: 'N₂↑ (if warm)', smell: 'Bitter / mild', temp: 'Ice bath 0–5°C',
    byproduct: 'NaCl + 2 H₂O', obsTags: ['gas'],
    obsText: 'Keep strictly ice-cold (273–278 K) to trap ArN₂⁺Cl⁻; warming releases N₂↑ gas giving phenol!',
    cardIds: ['u18-diazonium']
  },
  {
    id: 'hinsberg_2', name: 'Hinsberg Test (PhSO₂Cl / NaOH)', vessel: 'tube',
    beforeColor: '#F1F5F9', afterColor: '#CBD5E1', ppt: '#F8FAFC', pptLabel: '2° ppt↓',
    gas: null, smell: 'Pungent', temp: 'Shake + aq. NaOH',
    byproduct: 'HCl (neutralised)', obsTags: ['white'],
    obsText: '1° dissolves in aq. NaOH; 2° forms insoluble white sulphonamide ppt; 3° stays unreacted oily layer.',
    cardIds: ['u20-hinsberg-carbyl']
  },
  {
    id: 'carius_agx', name: 'Carius Halogen (AgX ppt)', vessel: 'tube',
    beforeColor: '#E0F2FE', afterColor: '#F1F5F9', ppt: '#FEF08A', pptLabel: 'AgCl/Br/I↓',
    gas: null, smell: 'HNO₃ fumes', temp: 'Boil + AgNO₃',
    byproduct: 'AgX↓ (white/pale/yellow)', obsTags: ['white', 'yellow'],
    obsText: 'AgCl = white (NH₃ soluble), AgBr = pale yellow (sparingly soluble), AgI = bright yellow (insoluble).',
    cardIds: ['u13-quant-formulas', 'u16-vinyl-allyl-benzyl']
  },
  {
    id: 'default_heat', name: 'Standard Reaction Flask', vessel: 'flask',
    beforeColor: '#E2E8F0', afterColor: '#99F6E4', ppt: null,
    gas: null, smell: 'Organic vapour', temp: 'Controlled Δ',
    byproduct: 'Check arrow', obsTags: [],
    obsText: 'Clean organic transformation — watch reagent selectivity & conditions strictly.',
    cardIds: []
  }
];

export const OBSERVATION_FILTERS = [
  { id: 'yellow', label: 'Yellow ppt ↓', color: '#EAB308' },
  { id: 'white', label: 'White ppt ↓', color: '#94A3B8' },
  { id: 'red', label: 'Red / Orange ppt', color: '#DC2626' },
  { id: 'silver', label: 'Silver Mirror', color: '#64748B' },
  { id: 'colorless', label: 'Colorless ho gaya', color: '#0F766E' },
  { id: 'gas', label: 'Gas Bubbles ↑', color: '#0284C7' },
  { id: 'violet', label: 'Violet / Blood-Red / Blue', color: '#7C3AED' },
  { id: 'smell', label: 'Foul / Fruity Smell', color: '#B45309' }
];

export function getLabPresetById(id) {
  return LAB_PRESETS.find((p) => p.id === id) || LAB_PRESETS[LAB_PRESETS.length - 1];
}

export function getLabPresetForCard(card) {
  if (!card) return getLabPresetById('default_heat');
  const direct = LAB_PRESETS.find((p) => p.cardIds.includes(card.id));
  if (direct) return direct;
  const hay = `${card.name} ${card.reagent} ${card.product}`.toLowerCase();
  if (hay.includes('iodoform') || hay.includes('chi₃')) return getLabPresetById('iodoform');
  if (hay.includes('tollens') || hay.includes('silver mirror')) return getLabPresetById('tollens');
  if (hay.includes('fehling')) return getLabPresetById('fehling');
  if (hay.includes('br₂/h₂o') || hay.includes('bromine')) return getLabPresetById('phenol_br2');
  if (hay.includes('diazon') || hay.includes('n₂')) return getLabPresetById('diazonium');
  if (hay.includes('socl₂')) return getLabPresetById('darzens');
  if (hay.includes('fecl₃')) return getLabPresetById('fecl3');
  if (hay.includes('nahco₃') || hay.includes('co₂')) return getLabPresetById('nahco3');
  return getLabPresetById('default_heat');
}

/* Crisp Animated Lab Chamber SVG (Beaker / RB Flask / Test Tube) */
export function renderLabChamberSVG(preset, { compact = false, showMeta = true } = {}) {
  const p = preset || getLabPresetById('default_heat');
  const uid = `lc-${p.id}-${Math.floor(Math.random() * 9999)}`;
  const w = compact ? 132 : 210;
  const h = compact ? 126 : 168;

  const gasMarkup = p.gas ? `
    <g class="lc-bubbles">
      <circle cx="52" cy="86" r="3" fill="#FFFFFF" opacity="0.85"><animate attributeName="cy" values="92;48" dur="1.7s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.9;0" dur="1.7s" repeatCount="indefinite"/></circle>
      <circle cx="64" cy="80" r="2.3" fill="#FFFFFF" opacity="0.8"><animate attributeName="cy" values="94;44" dur="1.35s" begin="0.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.85;0" dur="1.35s" begin="0.4s" repeatCount="indefinite"/></circle>
      <circle cx="58" cy="90" r="3.4" fill="#FFFFFF" opacity="0.75"><animate attributeName="cy" values="96;42" dur="2.1s" begin="0.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.8;0" dur="2.1s" begin="0.8s" repeatCount="indefinite"/></circle>
      <text x="60" y="13" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--teal)">${p.gas}</text>
    </g>` : '';

  const pptMarkup = p.ppt ? `
    <g class="lc-ppt">
      <circle cx="48" cy="74" r="2.2" fill="${p.ppt}" stroke="#64748B" stroke-width="0.4"><animate attributeName="cy" values="66;108" dur="2.2s" repeatCount="indefinite"/></circle>
      <circle cx="60" cy="70" r="2.5" fill="${p.ppt}" stroke="#64748B" stroke-width="0.4"><animate attributeName="cy" values="64;109" dur="1.8s" begin="0.4s" repeatCount="indefinite"/></circle>
      <circle cx="71" cy="76" r="2.1" fill="${p.ppt}" stroke="#64748B" stroke-width="0.4"><animate attributeName="cy" values="68;107" dur="2.5s" begin="0.8s" repeatCount="indefinite"/></circle>
      <ellipse cx="60" cy="109" rx="19" ry="7.5" fill="${p.ppt}" stroke="rgba(15,23,42,0.22)" stroke-width="0.8"/>
      ${!compact && p.pptLabel ? `<text x="60" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--text)">${p.pptLabel}</text>` : ''}
    </g>` : '';

  const mirrorGrad = p.mirror ? `
    <linearGradient id="${uid}-mir" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="40%" stop-color="#F8FAFC"/>
      <stop offset="70%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>` : '';

  const vesselPath = p.vessel === 'beaker'
    ? `<path d="M 32 34 L 36 106 A 10 10 0 0 0 46 116 L 74 116 A 10 10 0 0 0 84 106 L 88 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
       <path d="M 35 66 L 37 106 A 9 9 0 0 0 46 115 L 74 115 A 9 9 0 0 0 83 106 L 85 66 Z" fill="${p.mirror ? `url(#${uid}-mir)` : p.afterColor}" opacity="${p.turbid ? 0.92 : 0.8}">
         ${!p.mirror && p.beforeColor !== p.afterColor ? `<animate attributeName="fill" values="${p.beforeColor};${p.afterColor};${p.afterColor}" dur="3.6s" repeatCount="indefinite"/>` : ''}
       </path>`
    : p.vessel === 'flask'
      ? `<path d="M 48 22 L 48 50 L 30 92 A 22 22 0 0 0 50 118 L 70 118 A 22 22 0 0 0 90 92 L 72 50 L 72 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
         <line x1="44" y1="22" x2="76" y2="22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
         <path d="M 36 84 L 32 93 A 21 21 0 0 0 50 117 L 70 117 A 21 21 0 0 0 88 93 L 84 84 Z" fill="${p.afterColor}" opacity="0.82">
           ${p.beforeColor !== p.afterColor ? `<animate attributeName="fill" values="${p.beforeColor};${p.afterColor};${p.afterColor}" dur="3.6s" repeatCount="indefinite"/>` : ''}
         </path>`
      : `<rect x="35" y="18" width="50" height="5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
         <path d="M 40 23 L 40 97 A 20 20 0 0 0 80 97 L 80 23" fill="none" stroke="currentColor" stroke-width="2"/>
         <path d="M 41 62 L 41 97 A 19 19 0 0 0 79 97 L 79 62 Z" fill="${p.mirror ? `url(#${uid}-mir)` : p.afterColor}" opacity="${p.turbid ? 0.94 : 0.82}">
           ${!p.mirror && p.beforeColor !== p.afterColor ? `<animate attributeName="fill" values="${p.beforeColor};${p.afterColor};${p.afterColor}" dur="3.6s" repeatCount="indefinite"/>` : ''}
         </path>`;

  const colorSwatch = !compact ? `
    <g transform="translate(120,30)">
      <circle cx="8" cy="8" r="6" fill="${p.beforeColor}" stroke="var(--border-strong)" stroke-width="1"/>
      <text x="19" y="11" font-size="9.5" fill="var(--muted)">Before</text>
      <line x1="8" y1="16" x2="8" y2="29" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 2"/>
      <circle cx="8" cy="36" r="6" fill="${p.mirror ? '#CBD5E1' : p.afterColor}" stroke="var(--border-strong)" stroke-width="1"/>
      <text x="19" y="39" font-size="9.5" font-weight="600" fill="var(--text)">After</text>
      ${p.byproduct ? `<text x="2" y="62" font-family="var(--font-mono)" font-size="8.2" fill="var(--teal)">Out:</text><text x="2" y="74" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--text)">${p.byproduct.length > 18 ? p.byproduct.slice(0, 17) + '…' : p.byproduct}</text>` : ''}
    </g>` : '';

  const svg = `<svg viewBox="0 0 ${compact ? 120 : 252} 144" width="${compact ? w : 244}" height="${h}" role="img" aria-label="${p.name} lab chamber">
    <defs>${mirrorGrad}</defs>
    ${vesselPath}${pptMarkup}${gasMarkup}${colorSwatch}
  </svg>`;

  if (!showMeta || compact) return `<div class="lc-frame">${svg}</div>`;
  return `<div class="lc-wrap">
    <div class="lc-frame">${svg}</div>
    <div class="lc-chips">
      ${p.temp ? `<span class="pill pill-neutral">${p.temp}</span>` : ''}
      ${p.smell ? `<span class="pill pill-amber">${p.smell}</span>` : ''}
      ${p.gas ? `<span class="pill pill-teal">Gas: ${p.gas}</span>` : ''}
      ${p.pptLabel ? `<span class="pill pill-rose">Solid: ${p.pptLabel}</span>` : ''}
      ${p.mirror ? `<span class="pill pill-green">Silver Mirror</span>` : ''}
    </div>
  </div>`;
}
