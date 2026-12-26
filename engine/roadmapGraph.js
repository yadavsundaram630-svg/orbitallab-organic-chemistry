/* =====================================================================
   engine/roadmapGraph.js
   - Verified directed reaction graph across 9 functional groups:
     Alkene, Halide, Alcohol, Phenol, Aldehyde, Ketone, Acid, Amine, Diazonium
   - BFS shortest-path multi-step roadmap generator (A → B → C → D)
   - Conversion Matrix ("Battleship Grid") data + Retrosynthesis generator
   ===================================================================== */

export const FG_NODES = [
  { id: 'alkene', label: 'Alkene', example: 'CH₃–CH=CH₂' },
  { id: 'halide', label: 'Alkyl Halide', example: 'R–CH₂–Br' },
  { id: 'alcohol', label: '1° Alcohol', example: 'R–CH₂–OH' },
  { id: 'aldehyde', label: 'Aldehyde', example: 'R–CHO' },
  { id: 'ketone', label: 'Ketone', example: 'R–CO–CH₃' },
  { id: 'acid', label: 'Carboxylic Acid', example: 'R–COOH' },
  { id: 'amine', label: 'Amine (1°)', example: 'R–CH₂–NH₂' },
  { id: 'phenol', label: 'Phenol', example: 'C₆H₅–OH' },
  { id: 'diazonium', label: 'Diazonium Salt', example: 'C₆H₅N₂⁺Cl⁻' }
];

/* Strictly verified NCERT edges (NO incompatible chemistry!) */
export const FG_EDGES = [
  { from: 'alkene', to: 'halide', reagent: 'HBr + Peroxide (anti-Mark) / HBr (Mark)', note: 'Peroxide works ONLY for HBr!' },
  { from: 'alkene', to: 'alcohol', reagent: '1. B₂H₆/THF  2. H₂O₂, OH⁻ (anti-Mark)', note: 'No carbocation rearrangement' },
  { from: 'alkene', to: 'aldehyde', reagent: '1. O₃  2. Zn / H₂O (reductive)', note: 'Cleaves C=C to carbonyls' },
  { from: 'alkene', to: 'ketone', reagent: '1. O₃  2. Zn / H₂O (branched alkene)', note: 'Disubstituted =C gives ketone' },

  { from: 'halide', to: 'alkene', reagent: 'alc. KOH, Δ (E2 β-elimination)', note: 'Saytzeff alkene major' },
  { from: 'halide', to: 'alcohol', reagent: 'aq. KOH / NaOH, Δ', note: 'Nucleophilic substitution' },
  { from: 'halide', to: 'amine', reagent: 'Gabriel: K-phthalimide → aq. NaOH', note: 'Pure aliphatic 1° amine only' },
  { from: 'halide', to: 'acid', reagent: '1. KCN  2. H₃O⁺ (step-up +1C)', note: 'KCN gives R–CN (AgCN gives R–NC!)' },

  { from: 'alcohol', to: 'alkene', reagent: 'conc. H₂SO₄, 443 K (or Al₂O₃)', note: 'Dehydration to alkene' },
  { from: 'alcohol', to: 'halide', reagent: 'SOCl₂ (+ py for inversion)', note: 'Darzens cleanest method' },
  { from: 'alcohol', to: 'aldehyde', reagent: 'PCC / CH₂Cl₂ (or Cu / 573 K)', note: 'Stops cleanly at aldehyde' },
  { from: 'alcohol', to: 'acid', reagent: 'KMnO₄ / H⁺ or Jones (CrO₃/H₂SO₄)', note: 'Strong aqueous oxidant' },

  { from: 'aldehyde', to: 'alcohol', reagent: 'NaBH₄ / MeOH (or LiAlH₄)', note: 'Reduces CHO → CH₂OH' },
  { from: 'aldehyde', to: 'acid', reagent: 'Tollens’ / K₂Cr₂O₇ / H⁺', note: 'Mild oxidation works for –CHO' },
  { from: 'aldehyde', to: 'ketone', reagent: '1. CH₃MgBr/H₃O⁺  2. CrO₃', note: '1°→2° alcohol→ketone (+1C)' },

  { from: 'ketone', to: 'alcohol', reagent: 'NaBH₄ (→ 2° alcohol)', note: 'C=C spared if present' },
  { from: 'ketone', to: 'alkene', reagent: '1. NaBH₄  2. conc. H₂SO₄, Δ', note: 'Or Clemmensen/WKR for alkane!' },
  { from: 'ketone', to: 'acid', reagent: 'I₂ / NaOH (haloform, methyl ketone)', note: 'Cleaves methyl ketone −1C' },

  { from: 'acid', to: 'alcohol', reagent: 'LiAlH₄ / dry ether, then H₃O⁺', note: 'NaBH₄ does NOT reduce –COOH!' },
  { from: 'acid', to: 'amine', reagent: '1. NH₃, Δ  2. Br₂ / NaOH (Hofmann)', note: 'Step-down −1C amide→amine' },
  { from: 'acid', to: 'aldehyde', reagent: '1. SOCl₂  2. H₂ / Pd–BaSO₄ (Rosenmund)', note: 'Stops at aldehyde cleanly' },
  { from: 'acid', to: 'halide', reagent: 'Ag-salt + Br₂ / CCl₄ (Hunsdiecker)', note: 'Step-down −1C halide' },

  { from: 'amine', to: 'alcohol', reagent: 'NaNO₂ + HCl (HNO₂), H₂O', note: 'Aliphatic diazonium loses N₂' },
  { from: 'amine', to: 'diazonium', reagent: 'NaNO₂ + HCl, 273–278 K (for ArNH₂)', note: 'Ice-cold! Stable 0–5 °C' },
  { from: 'amine', to: 'phenol', reagent: '1. NaNO₂/HCl (0°C)  2. warm H₂O (ArNH₂)', note: 'Via aryl diazonium salt' },

  { from: 'diazonium', to: 'phenol', reagent: 'Warm H₂O (~283 K)', note: 'Hydrolysis releases N₂' },
  { from: 'diazonium', to: 'halide', reagent: 'Cu₂Cl₂/HCl (Sandmeyer) or KI (ArI)', note: 'HBF₄/Δ gives Ar–F' },
  { from: 'diazonium', to: 'amine', reagent: '1. CuCN  2. LiAlH₄ (+1C benzylamine)', note: 'Or acid hydrolysis → ArCOOH' },
  { from: 'diazonium', to: 'acid', reagent: '1. CuCN / KCN  2. H₃O⁺', note: 'Yields benzoic acid (+1C)' },

  { from: 'phenol', to: 'aldehyde', reagent: 'CHCl₃ + aq. NaOH (340 K), H⁺ (RTR)', note: 'Salicylaldehyde (ortho major)' },
  { from: 'phenol', to: 'acid', reagent: 'NaOH + CO₂ (400 K, 4–7 atm), H⁺', note: 'Kolbe-Schmidt → salicylic acid' },
  { from: 'phenol', to: 'amine', reagent: '1. Zn dust, Δ → PhH  2. HNO₃/H₂SO₄  3. Sn/HCl', note: 'Classic Board conversion!' },
  { from: 'phenol', to: 'diazonium', reagent: 'Zn dust → HNO₃/H₂SO₄ → Sn/HCl → NaNO₂/HCl', note: '4-step aromatic bridge' }
];

export function findShortestPath(startId, endId) {
  if (startId === endId) return [];
  const queue = [[startId, []]];
  const visited = new Set([startId]);

  while (queue.length) {
    const [node, path] = queue.shift();
    for (const edge of FG_EDGES) {
      if (edge.from !== node) continue;
      const nextPath = [...path, edge];
      if (edge.to === endId) return nextPath;
      if (!visited.has(edge.to)) {
        visited.add(edge.to);
        queue.push([edge.to, nextPath]);
      }
    }
  }
  return null;
}

export function generateRandomRoadmap(minSteps = 2, maxSteps = 4) {
  const ids = FG_NODES.map((n) => n.id);
  for (let tries = 0; tries < 80; tries++) {
    const a = ids[Math.floor(Math.random() * ids.length)];
    const b = ids[Math.floor(Math.random() * ids.length)];
    if (a === b) continue;
    const path = findShortestPath(a, b);
    if (path && path.length >= minSteps && path.length <= maxSteps) {
      const nodeMap = Object.fromEntries(FG_NODES.map((n) => [n.id, n]));
      return {
        start: nodeMap[a],
        end: nodeMap[b],
        steps: path.map((e) => ({
          ...e,
          fromNode: nodeMap[e.from],
          toNode: nodeMap[e.to]
        }))
      };
    }
  }
  // Guaranteed fallback
  const path = findShortestPath('alkene', 'acid');
  const nodeMap = Object.fromEntries(FG_NODES.map((n) => [n.id, n]));
  return {
    start: nodeMap.alkene,
    end: nodeMap.acid,
    steps: path.map((e) => ({ ...e, fromNode: nodeMap[e.from], toNode: nodeMap[e.to] }))
  };
}

export function getNodeLabel(id) {
  const n = FG_NODES.find((x) => x.id === id);
  return n ? n.label : id;
}

/* Curated Retrosynthesis Disconnect Challenges (Reverse Engineering) */
export const RETRO_CASES = [
  {
    id: 'retro-salicylic',
    target: 'Salicylic acid (2-hydroxybenzoic acid)',
    startHint: 'Phenol',
    stepsBack: [
      { prompt: 'Disconnect –COOH backwards: which named reaction adds –COOH ortho to phenol?', options: ['Kolbe-Schmidt (NaOH + CO₂, 400 K, 4–7 atm, H⁺)', 'Reimer-Tiemann (CHCl₃ + NaOH)', 'Friedel-Crafts acylation', 'Gattermann-Koch'], answer: 0 },
      { prompt: 'If you must start from Aniline instead of Phenol, what intermediate bridges Aniline → Phenol?', options: ['Benzenediazonium chloride (NaNO₂/HCl 0°C → warm H₂O)', 'Acetanilide (Ac₂O)', 'Nitrobenzene (HNO₃)', 'Sulphanilic acid'], answer: 0 }
    ]
  },
  {
    id: 'retro-propylamine',
    target: 'Propan-1-amine (CH₃CH₂CH₂NH₂, +1 C from EtBr)',
    startHint: 'Bromoethane (CH₃CH₂Br)',
    stepsBack: [
      { prompt: 'How do you extend a 2-carbon halide to a 3-carbon nitrogen chain?', options: ['KCN (SN2) → CH₃CH₂CN', 'AgCN → CH₃CH₂NC', 'NH₃ directly → EtNH₂', 'Hofmann bromamide'], answer: 0 },
      { prompt: 'How do you reduce propanenitrile (CH₃CH₂CN) cleanly to propan-1-amine?', options: ['LiAlH₄ / ether or H₂/Ni (or Na/EtOH Mendius)', 'Stephen reduction (SnCl₂/HCl)', 'PCC / CH₂Cl₂', 'H₃O⁺ hydrolysis'], answer: 0 }
    ]
  },
  {
    id: 'retro-aniline-from-benz',
    target: 'p-Nitroaniline (pure)',
    startHint: 'Aniline',
    stepsBack: [
      { prompt: 'Before nitration, why must we protect aniline with Ac₂O / pyridine?', options: ['Prevents protonation to meta-directing anilinium (–NH₃⁺) ion', 'Makes –NH₂ meta-directing', 'Enables Friedel-Crafts reaction', 'Prevents oxidation to phenol'], answer: 0 },
      { prompt: 'Final step after nitrating acetanilide to p-nitroacetanilide?', options: ['Acid/base hydrolysis (H₃O⁺ or OH⁻, Δ) to cleave acetyl group', 'Clemmensen reduction', 'Sandmeyer reaction', 'Oxidation with KMnO₄'], answer: 0 }
    ]
  },
  {
    id: 'retro-benzaldehyde',
    target: 'Benzaldehyde (C₆H₅CHO)',
    startHint: 'Toluene (C₆H₅CH₃)',
    stepsBack: [
      { prompt: 'Which reagent oxidises toluene to benzaldehyde WITHOUT over-oxidising to benzoic acid?', options: ['CrO₂Cl₂ / CS₂ then H₃O⁺ (Etard)', 'Plain CrO₃ / H₂SO₄', 'Hot alk. KMnO₄', 'Tolllens’ reagent'], answer: 0 },
      { prompt: 'Alternative precursor: from Benzoyl chloride (PhCOCl), which reagent gives PhCHO?', options: ['H₂ / Pd–BaSO₄ (Rosenmund reduction)', 'LiAlH₄ / ether', 'Zn–Hg / HCl', 'NaBH₄ / MeOH'], answer: 0 }
    ]
  }
];
