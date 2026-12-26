/* =====================================================================
   data/syllabus_map.js
   Active 2026–27 Syllabus Scope: NCERT + NEET UG (Units 13–20)
   & UP Board Class 12 English Medium (Units 6–10 = 35/70 marks).
   Excluded deleted chapters: Polymers, Chemistry in Everyday Life.
   ===================================================================== */

export const SYLLABUS_META = {
  session: '2026–27 Working Reference',
  boards: ['NCERT', 'NEET UG (NMC Units 13–20)', 'UP Board Class 12 Eng (Units 6–10 = 35/70)'],
  excluded: ['Polymers (Deleted)', 'Chemistry in Everyday Life (Deleted)', 'Environmental Chemistry (Deleted)'],
  sources: {
    vdSir: 'neet 2027/ (VD Sir / KGS NEET Handwritten PDFs — 7 files inspected)',
    allenTyped: 'Drive Root Typed Theory PDFs (POC, Structural Isomerism, GOC, Hydrocarbons, Halogens, Alcohols/Ethers, Aldehydes/Ketones/Acids, Amines, Biomolecules)',
    allRxn: 'All Reactions of chemistry.pdf (@Simpli5yre NEET-2026 condensed sheet)'
  }
};

export const QUEST_PATH = [
  { id: 'level1', num: 1, title: 'IUPAC & Isomerism', subtitle: 'Unit 14 · Class 11', route: 'quest-level1', chapterId: 'u14' },
  { id: 'level2', num: 2, title: 'GOC & Electron Flow', subtitle: 'Effects · Stability', route: 'quest-level2', chapterId: 'u14' },
  { id: 'level3', num: 3, title: 'Reagent Alchemy', subtitle: 'Units 16–18 · Class 12', route: 'quest-level3', chapterId: 'u17' },
  { id: 'level4', num: 4, title: 'POC Detective Lab', subtitle: 'Unit 20 · Tests', route: 'quest-level4', chapterId: 'u20' },
  { id: 'level5', num: 5, title: 'Biomolecules Vault', subtitle: 'Unit 19 · Theory', route: 'quest-level5', chapterId: 'u19' },
  { id: 'level6', num: 6, title: 'Roadmap Boss Fights', subtitle: 'A → B → C → D', route: 'quest-level6', chapterId: null }
];

export const CHAPTERS = [
  {
    id: 'u13',
    unit: 'Unit 13',
    classLevel: 11,
    title: 'Purification & Characterisation',
    shortTitle: 'Purification & Quant.',
    weightage: '1–2 Qs · ~4–8 marks',
    upBoardMarks: 'Class 11 Foundation',
    phaseFocus: ['neet'],
    description: 'Sublimation, crystallisation, distillation types, chromatography (TLC/Column/Paper), Lassaigne test & Dumas/Kjeldahl/Carius numericals.',
    sourceRef: 'POC_Theory.pdf (20p) · NCERT Ch. 8 (Class 11)',
    dataKey: 'class11',
    keyTopics: ['Sublimation & Crystallisation', 'Simple/Fractional/Vacuum/Steam Distillation', 'Column, TLC & Paper Chromatography (Rf)', 'Lassaigne Extract (N, S, N+S, X, P)', 'Dumas, Kjeldahl & Carius Formulas'],
    spiderCenter: 'Purification & Analysis'
  },
  {
    id: 'u14',
    unit: 'Unit 14',
    classLevel: 11,
    title: 'IUPAC, Isomerism & GOC',
    shortTitle: 'GOC & Isomerism',
    weightage: '3–4 Qs · ~12–16 marks',
    upBoardMarks: 'Class 11 Foundation',
    phaseFocus: ['neet', 'board'],
    description: 'IUPAC priority order, structural & stereoisomerism (E/Z, R/S, optical, conformations), bond fission, inductive/resonance/hyperconjugation, stability & acidity/basicity.',
    sourceRef: 'StereoisomerismVDSirCleaned.pdf (54p) · GOC_Theory.pdf (26p) · StructuralIsomerism_Theory.pdf (18p)',
    dataKey: 'class11',
    keyTopics: ['IUPAC Naming & Priority Table', 'Chain, Position, Functional, Metamerism, Tautomerism', 'Geometrical (E/Z), Optical (R/S, Meso, Racemic), Conformers', 'Bond Fission & Intermediates', '+I/−I, +M/−M, Hyperconjugation & Aromaticity'],
    spiderCenter: 'GOC & Effects'
  },
  {
    id: 'u15',
    unit: 'Unit 15',
    classLevel: 11,
    title: 'Hydrocarbons',
    shortTitle: 'Hydrocarbons',
    weightage: '2–3 Qs · ~8–12 marks',
    upBoardMarks: 'Class 11 Foundation',
    phaseFocus: ['neet', 'board'],
    description: 'Alkanes (Wurtz, Kolbe, halogenation, conformations), Alkenes (Markovnikov, Kharasch peroxide, ozonolysis, Baeyer), Alkynes (Lindlar/Birch, acidity), Benzene & EAS.',
    sourceRef: 'Hydrocarbon_Theory.pdf (48p) · NCERT Ch. 9 (Class 11)',
    dataKey: 'class11',
    keyTopics: ['Wurtz, Decarboxylation & Kolbe Electrolysis', 'Hydration, Hydroboration & Ozonolysis', 'HBr + Peroxide vs HCl/HI Rule', 'Lindlar vs Birch Reduction', 'Benzene EAS & Directing Influence'],
    spiderCenter: 'Alkenes / Alkynes / PhH'
  },
  {
    id: 'u16',
    unit: 'Unit 16',
    classLevel: 12,
    title: 'Haloalkanes & Haloarenes',
    shortTitle: 'Haloalkanes & Arenes',
    weightage: '2–3 Qs · ~8–12 marks',
    upBoardMarks: 'UP Board Unit 6 · 6 marks',
    phaseFocus: ['board', 'neet'],
    description: 'SN1/SN2/E1/E2 kinetics & stereochemistry, Darzens (SOCl₂ ± py), Finkelstein, Swarts, ambident nucleophiles, haloarene +M/−I paradox, CHCl₃, CHI₃, CCl₄, Freons & DDT.',
    sourceRef: 'HaloalkanesandHaloarenesVDSirCompressed.pdf (323p) · Halogen_Theory.pdf · NCERT Ch. 6',
    dataKey: 'class12',
    keyTopics: ['Darzens (SOCl₂ ± pyridine)', 'KCN vs AgCN & KNO₂ vs AgNO₂', 'Finkelstein, Swarts, Wurtz-Fittig', 'SN1 vs SN2 & Retention/Inversion', 'CHCl₃, CCl₄, Freons & DDT Impacts'],
    spiderCenter: 'R–X & Ar–X'
  },
  {
    id: 'u17',
    unit: 'Unit 17',
    classLevel: 12,
    title: 'Alcohols, Phenols, Ethers & Carbonyls',
    shortTitle: 'O-Containing Compounds',
    weightage: '5–6 Qs · ~20–24 marks',
    upBoardMarks: 'UP Board Units 7–8 · 15 marks',
    phaseFocus: ['board', 'neet'],
    description: 'Alcohols (Lucas, Cu/573 K, PCC/CrO₃), Phenols (Reimer-Tiemann, Kolbe, Br₂/H₂O vs CCl₄), Ethers (Williamson, HI cleavage), Aldehydes/Ketones (Aldol, Cannizzaro, Etard, Clemmensen, Wolff-Kishner) & Carboxylic Acids (HVZ, NaBH₄ vs LiAlH₄).',
    sourceRef: 'AlcoholsPhenolsEthers_VDSir (299p) · AldehydesKetones_VDSir (180p) · CarboxylicAcids_VDSir (96p) · NCERT Ch. 7–8',
    dataKey: 'class12',
    keyTopics: ['Cu/573 K & Selective Oxidants', 'Williamson & HI Ether Cleavage', 'Reimer-Tiemann & Kolbe-Schmidt', 'Etard, Stephen, Rosenmund, Clemmensen, WKR', 'Aldol, Cannizzaro, Tollens, Fehling, HVZ'],
    spiderCenter: 'R–OH / PhOH / C=O / –COOH'
  },
  {
    id: 'u18',
    unit: 'Unit 18',
    classLevel: 12,
    title: 'Amines & Diazonium Salts',
    shortTitle: 'Amines & Diazonium',
    weightage: '2 Qs · ~8 marks',
    upBoardMarks: 'UP Board Unit 9 · 6 marks',
    phaseFocus: ['board', 'neet'],
    description: 'Basicity (gas vs aq. methyl/ethyl), Gabriel phthalimide, Hofmann bromamide, Carbylamine, Hinsberg, aniline direct nitration (51:47:2) & Friedel-Crafts block, Sandmeyer, Gattermann, Balz-Schiemann & coupling.',
    sourceRef: 'AminesVDSirCompressed.pdf (113p) · Amines_Theory.pdf · NCERT Ch. 9',
    dataKey: 'class12',
    keyTopics: ['Gas vs Aqueous Basicity Order', 'Gabriel & Hofmann Bromamide', 'Hinsberg & Carbylamine Tests', 'Aniline Nitration 51:47:2 & AlCl₃ Block', 'Diazonium Replacements & Azo Dye'],
    spiderCenter: 'R–NH₂ & ArN₂⁺Cl⁻'
  },
  {
    id: 'u19',
    unit: 'Unit 19',
    classLevel: 12,
    title: 'Biomolecules',
    shortTitle: 'Biomolecules',
    weightage: '2 Qs · ~8 marks',
    upBoardMarks: 'UP Board Unit 10 · 8 marks',
    phaseFocus: ['board', 'neet'],
    description: 'Glucose/fructose reactions, anomers & mutarotation, reducing vs non-reducing sugars, glycosidic/peptide bonds, amino acids & zwitterion, protein denaturation, enzymes, vitamins, DNA/RNA & hormones.',
    sourceRef: 'BiomoleculesVDSirCleaned.pdf (38p) · Biomolecules_Theory.pdf · NCERT Ch. 10',
    dataKey: 'poc_bio',
    keyTopics: ['Glucose HI / Br₂ / HNO₃ / Pentaacetate', 'Reducing vs Non-reducing (Fructose vs Sucrose)', 'Disaccharides & Polysaccharides', 'Amino Acids, Proteins & Denaturation', 'Vitamins, DNA/RNA & Hormones'],
    spiderCenter: 'Biomolecules'
  },
  {
    id: 'u20',
    unit: 'Unit 20',
    classLevel: 12,
    title: 'Practical Organic Chemistry',
    shortTitle: 'POC & Tests',
    weightage: '2 Qs · ~8 marks',
    upBoardMarks: 'Practical & Viva + Board Qs',
    phaseFocus: ['neet', 'board'],
    description: 'All distinguishing tests (Lassaigne, Tollens, Fehling, Lucas, Iodoform, Hinsberg, Carbylamine, FeCl₃, Azo dye, Br₂ water, Baeyer, NaHCO₃, Schiff, NaHSO₃) and key preparations (iodoform, acetanilide, p-nitroacetanilide, aniline yellow).',
    sourceRef: 'POC_Theory.pdf (20p) · NMC Unit 20 & NCERT Lab Manual',
    dataKey: 'poc_bio',
    keyTopics: ['Lassaigne (N, S, N+S Blood-Red, X, P)', 'Carbonyl Tests (Tollens, Fehling, Schiff, NaHSO₃)', 'Alcohol/Amine/Phenol Tests', 'Iodoform & Haloform Scope', 'Key Lab Preparations'],
    spiderCenter: 'POC Tests'
  }
];

export const NOTES_VS_NCERT_ALERTS = [
  {
    id: 'alert-kolbe',
    topic: 'Kolbe-Schmidt Reaction (Base Cation Effect)',
    chapter: 'u17',
    ncertWording: 'Phenol + NaOH → Sodium phenoxide + CO₂ (400 K, 4–7 atm) → H⁺ → Salicylic acid (2-hydroxybenzoic acid, ortho major).',
    notesWording: 'AllReactions.pdf #13 lists "CO₂ + KOH → Para / Ortho". Larger K⁺ cation weakens chelation, increasing para fraction.',
    examKey: 'NCERT default: NaOH gives ortho-salicylic acid (major). Use para-major ONLY when KOH is explicitly specified.',
    source: 'AllReactions.pdf #13 vs NCERT Ch. 7'
  },
  {
    id: 'alert-sodalime',
    topic: 'Soda-Lime Decarboxylation Reagent Typo',
    chapter: 'u15',
    ncertWording: 'RCOONa + NaOH + CaO (3:1 soda lime) + Δ → R–H + Na₂CO₃.',
    notesWording: 'AllReactions.pdf #44 prints "NaOH/CHO" (author/OCR typo in PDF).',
    examKey: 'Always write NaOH + CaO (quicklime), NEVER NaOH/CHO.',
    source: 'AllReactions.pdf #44 vs NCERT Class 11 Ch. 9'
  },
  {
    id: 'alert-swarts',
    topic: 'Swarts Reaction Fluorinating Agent',
    chapter: 'u16',
    ncertWording: 'Heating alkyl chloride/bromide with metallic fluorides such as AgF, Hg₂F₂, CoF₂ or SbF₃ gives R–F.',
    notesWording: 'AllReactions.pdf #48 abbreviates "HgF2" instead of mercurous fluoride Hg₂F₂.',
    examKey: 'Exact NCERT formula is Hg₂F₂ (mercurous fluoride), along with AgF, CoF₂, SbF₃.',
    source: 'AllReactions.pdf #48 vs NCERT Ch. 6'
  },
  {
    id: 'alert-rtr',
    topic: 'Reimer-Tiemann Base & Carboxylation Variant',
    chapter: 'u17',
    ncertWording: 'Phenol + CHCl₃ + aq. NaOH (340 K), then H⁺ → Salicylaldehyde (ortho major); electrophile is :CCl₂.',
    notesWording: 'AllReactions.pdf #10–12 adds CHCl₃ + KOH, CCl₄ + KOH (RT Carboxylation → salicylic acid), and Abnormal RTR (para-substituted phenol → cyclohexadienone ring expansion/gem-dichloromethyl).',
    examKey: 'NCERT core = CHCl₃ + aq. NaOH → salicylaldehyde; treat CCl₄/KOH & abnormal RTR as NEET Bonus Notes Extra.',
    source: 'AllReactions.pdf #10–12 vs NCERT Ch. 7'
  },
  {
    id: 'alert-basicity',
    topic: 'Amine Basicity Phase & Alkyl Group',
    chapter: 'u18',
    ncertWording: 'Gas phase: 3° > 2° > 1° > NH₃. Aqueous methyl: 2° > 1° > 3° > NH₃. Aqueous ethyl: 2° > 3° > 1° > NH₃.',
    notesWording: 'Coaching shortcuts often teach "213 for Me, 231 for Et" — always verify whether the question says aqueous or gas phase!',
    examKey: 'Check phase FIRST: gas phase has zero solvation effect, so +I alone decides (3° > 2° > 1°).',
    source: 'Amines_Theory.pdf vs NCERT Ch. 9'
  },
  {
    id: 'alert-lassaigne',
    topic: 'Lassaigne N+S Together vs Excess Sodium',
    chapter: 'u20',
    ncertWording: 'When N and S are both present: NaSCN forms → blood-red [Fe(SCN)]²⁺ with Fe³⁺. With excess Na, NaSCN decomposes to NaCN + Na₂S (Prussian blue + violet possible).',
    notesWording: 'POC_Theory.pdf explicitly highlights why hydrazine (NH₂–NH₂) and diazonium salts fail Lassaigne test (no C attached / N₂ escapes on heating).',
    examKey: 'Default MCQ when N+S both present → blood-red colour due to [Fe(SCN)]²⁺.',
    source: 'POC_Theory.pdf vs NCERT Unit 8/13'
  }
];

/* =====================================================================
   SOURCE COVERAGE REPORT (Audited against Drive root + neet 2027/)
   Excludes promotional brochures (NEET_DREAMERS Rs1_Access) & Biology
   Biomolecules PDFs from Chemistry content.
   ===================================================================== */
export const SOURCE_COVERAGE_REPORT = [
  { unit: 'Unit 13 · Purification & Quant.', status: 'FULL TEXT', source: 'POC_Theory.pdf (20p, 5,898 words extracted)', needUpload: 'None — complete (optional NCERT Class 11 Ch. 8 scan).' },
  { unit: 'Unit 14 · IUPAC, Isomerism & GOC', status: 'PARTIAL (TEXT + SLIDES)', source: 'GOC_Theory.pdf (26p) · StructuralIsomerism_Theory.pdf (18p) · StereoisomerismVDSirCleaned.pdf (54p image slides)', needUpload: 'Direct typed NCERT Ch. 8 IUPAC table optional.' },
  { unit: 'Unit 15 · Hydrocarbons', status: 'FULL TEXT', source: 'Hydrocarbon_Theory.pdf (48p, 12,148 words extracted)', needUpload: 'None — complete.' },
  { unit: 'Unit 16 · Haloalkanes & Haloarenes', status: 'TEXT + KGS MERGE AUDITED', source: 'Halogen_Theory.pdf (4,427w) · Merge.pdf (38p image) · HaloalkanesHaloarenes_VDSir (323p image)', needUpload: 'OCR typos corrected (Conc. H₂SO₄, HBr, 300 atm, Friedel-Crafts). Upload typed NCERT Ch. 6 PDF if line-by-line Word-Swap expansion desired.' },
  { unit: 'Unit 17 · Alcohols, Phenols, Ethers & Carbonyls', status: 'TEXT + SLIDES', source: 'AlcoholEther_Theory.pdf (6,933w) · AldehydeKetoneAcid_Theory.pdf (1,139w) · VD Sir PDFs (299p+180p+96p image)', needUpload: 'Upload full typed Aldehydes/Ketones/Carboxylic Acids NCERT Ch. 8 PDF for extra intext lines (current typed PDF is brief).' },
  { unit: 'Unit 18 · Amines, Diazonium & Cyanides', status: 'FULL TEXT + SLIDES', source: 'Amines_Theory.pdf (3,881w) · AminesVDSir (113p image) · Cyanides/Isocyanides integrated here', needUpload: 'None — complete.' },
  { unit: 'Unit 19 · Biomolecules (Chemistry)', status: 'FULL TEXT + SLIDES', source: 'Biomolecules_Theory.pdf (5,458w) · BiomoleculesVDSir (38p image) — Biology Biomolecules PDFs excluded!', needUpload: 'None — strictly NCERT Chemistry aligned.' },
  { unit: 'Unit 20 · Practical Organic Chemistry', status: 'CONFIRMED (ALLEN DLP 2027)', source: 'POC_Theory.pdf (20p) + Allen Leader DLP 2027 Syllabus (5p, confirms acetanilide, p-nitroacetanilide, aniline yellow, iodoform)', needUpload: 'None — complete.' }
];

export const IGNORED_SOURCES = [
  'NEET_DREAMERS Rs1_Access (1).pdf — Promotional brochure, ignored.',
  'Class 11/12 Biology Biomolecules PDFs & Mindmaps — Kept separate from Chemistry Biomolecules.',
  'Polymers & Chemistry in Everyday Life — Strictly EXCLUDED (deleted from 2026–27 NEET/NCERT scope).'
];
