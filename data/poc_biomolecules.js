/* =====================================================================
   data/poc_biomolecules.js
   Unit 19: Biomolecules (BiomoleculesVDSir 38p + Biomolecules_Theory + NCERT Ch. 10)
   Unit 20: Practical Organic Chemistry (POC_Theory 20p + NMC Unit 20)
   Strict guardrails #14, #17, #23, #24, #25 enforced.
   ===================================================================== */

export const POC_BIO_CARDS = [
  /* ---------- UNIT 19: BIOMOLECULES ---------- */
  {
    id: 'u19-carbo-def', chapterId: 'u19', name: 'Carbohydrates Definition & Formula Exceptions',
    syncTag: 'Notes Extra / Trick', citation: 'BiomoleculesVDSirCleaned.pdf p.1 · NCERT Ch. 10',
    substrate: 'Polyhydroxy aldehydes or ketones (or compounds hydrolysing to them)',
    reagent: 'Old formula C<sub>x</sub>(H<sub>2</sub>O)<sub>y</sub> check',
    product: 'Optically active polyhydroxy carbonyls (exception: dihydroxyacetone!)',
    condition: 'HCHO = C₁(H₂O)₁ & CH₃COOH = C₂(H₂O)₂ are NOT carbohydrates; Rhamnose (C₆H₁₂O₅) IS a carbohydrate!',
    type: 'Biomolecules',
    mechanism: 'As highlighted on slide 1 of VD Sir’s Biomolecules notes, the hydrate-of-carbon view was discarded because acetic acid and formaldehyde fit C_x(H₂O)_y yet are not sugars, while deoxyribose (C₅H₁₀O₄) and rhamnose (C₆H₁₂O₅) deviate from the formula yet ARE sugars.',
    hint1: 'Look at C₆H₁₂O₅ (rhamnose) and C₅H₁₀O₄ (deoxyribose).',
    hint2: 'CH₃COOH satisfies C₂(H₂O)₂ — obviously not a sugar!',
    trick: 'Real definition = Optically active polyhydroxy aldehyde/ketone.',
    trap: 'Most monosaccharides are chiral; dihydroxyacetone is achiral yet classified as a ketotriose.'
  },
  {
    id: 'u19-glucose-rxns', chapterId: 'u19', name: 'Glucose Structural Proof Reactions',
    syncTag: 'NCERT Core', citation: 'Biomolecules_Theory.pdf · Guardrail #25',
    substrate: 'D-(+)-Glucose (C₆H₁₂O₆)',
    reagent: 'HI/Δ · Br₂/H₂O · conc. HNO₃ · NH₂OH · HCN · Ac₂O · Schiff/NaHSO₃',
    product: 'n-Hexane · Gluconic acid · Saccharic acid · Oxime · Cyanohydrin · Pentaacetate · NEGATIVE Schiff & NaHSO₃!',
    condition: 'Glucose pentaacetate does NOT react with NH₂OH (proves cyclic hemiacetal!)',
    type: 'Glucose Chemistry',
    mechanism: 'HI/Δ reduces all 6 C to straight-chain n-hexane. Br₂/H₂O (mild) oxidises ONLY –CHO to gluconic acid. Conc. HNO₃ oxidises BOTH –CHO and 1° –CH₂OH to saccharic acid. Pentaacetate locks the C-1 OH, stopping ring-opening so NH₂OH fails!',
    hint1: 'Match each oxidant strength: mild (Br₂/H₂O) vs strong (HNO₃) vs reducer (HI).',
    hint2: 'Why does glucose fail Schiff’s & NaHSO₃ test despite having –CHO?',
    trick: 'HI→Hexane, Br₂→Gluconic, HNO₃→Saccharic, Pentaacetate ignores NH₂OH.',
    trap: 'GUARDRAIL #25: Glucose gives NEGATIVE Schiff and NaHSO₃ tests!'
  },
  {
    id: 'u19-sugars-anomers', chapterId: 'u19', name: 'Anomers, Mutarotation & Reducing vs Non-Reducing',
    syncTag: 'NCERT Core', citation: 'Biomolecules_Theory.pdf · Guardrail #25',
    substrate: 'α/β-D-Glucose, Fructose, Maltose, Lactose, Sucrose',
    reagent: 'Tollens’ / Fehling’s test & glycosidic linkage check',
    product: 'Reducing: ALL monosaccharides (incl. Fructose!), Maltose, Lactose | Non-reducing: Sucrose, Starch, Cellulose',
    condition: 'α-D-glucose (+112°) ⇌ equilibrium (+52.5°) ⇌ β-D-glucose (+19°)',
    type: 'Sugars',
    mechanism: 'Anomers differ ONLY at the C-1 (aldose) or C-2 (ketose) hemiacetal/hemiketal carbon. Sucrose links α-D-glucose (C-1) to β-D-fructose (C-2), locking BOTH reducing centres → non-reducing and shows NO mutarotation. Sucrose is dextrorotatory (+66.5°) but hydrolysis yields invert sugar (−19.9°)!',
    hint1: 'Is a free hemiacetal/hemiketal carbon available to open in alkali?',
    hint2: 'Fructose IS reducing in alkaline Tollens’/Fehling’s via enolisation!',
    trick: 'Only Sucrose among common disaccharides is non-reducing ("S-N": Sucrose = Non-reducing).',
    trap: 'GUARDRAIL #25: Never label fructose as non-reducing!'
  },
  {
    id: 'u19-amino-proteins', chapterId: 'u19', name: 'Amino Acids, Zwitterion & Protein Structure',
    syncTag: 'NCERT Core', citation: 'Biomolecules_Theory.pdf · NCERT Ch. 10',
    substrate: 'α-Amino acids (all naturally occurring chiral ones are L-config; Glycine is achiral!)',
    reagent: 'Peptide bond (–CONH–) · Denaturation (heat / pH change)',
    product: 'Fibrous (keratin, myosin — insoluble) vs Globular (insulin, albumin — water-soluble)',
    condition: 'Denaturation breaks 2° & 3° structures ONLY; 1° peptide sequence stays intact!',
    type: 'Proteins',
    mechanism: 'At isoelectric point (pI), amino acid exists as dipolar zwitterion (⁺H₃N–CHR–COO⁻), migrating toward neither electrode. Essential amino acids (10, e.g. PVT TIM HALL) cannot be synthesised in the body.',
    hint1: 'Which is the ONLY optically inactive natural α-amino acid?',
    hint2: 'Think of boiling an egg: peptide covalent bonds survive, H-bonds unfold.',
    trick: 'PVT TIM HALL = 10 Essential amino acids. Glycine = achiral.',
    trap: 'Denaturation never destroys the 1° (primary) structure of proteins!'
  },
  {
    id: 'u19-vitamins', chapterId: 'u19', name: 'Vitamins Solubility & Deficiency Diseases',
    syncTag: 'NCERT Core', citation: 'Biomolecules_Theory.pdf · NCERT Ch. 10',
    substrate: 'Fat-soluble (A, D, E, K) vs Water-soluble (B-complex, C)',
    reagent: 'Deficiency disease recall',
    product: 'A: Xerophthalmia/Night blindness · B₁: Beri-beri · B₂: Cheilosis · B₆: Convulsions · B₁₂: Pernicious anaemia · C: Scurvy · D: Rickets/Osteomalacia · E: Muscle weakness/Fragile RBC · K: Delayed blood clotting',
    condition: 'B & C must be supplied regularly (excreted in urine), EXCEPT B₁₂ (stored in liver!)',
    type: 'Vitamins',
    mechanism: 'Cobalt (Co) is the central metal in Vitamin B₁₂ (cyanocobalamin). Vitamin C is L-ascorbic acid (destroyed rapidly on prolonged heating/exposure).',
    hint1: 'KEDA = Fat-soluble (stored in liver & adipose).',
    hint2: 'Which water-soluble vitamin IS stored in the body? B₁₂!',
    trick: 'A-D-E-K fat soluble; B₁₂ contains Cobalt & stores in liver.',
    trap: 'B₁₂ is the lone water-soluble exception that CAN be stored in the human body.'
  },
  {
    id: 'u19-nucleic-hormones', chapterId: 'u19', name: 'Nucleic Acids (DNA vs RNA) & Hormones',
    syncTag: 'NCERT Core', citation: 'Biomolecules_Theory.pdf · NCERT Ch. 10',
    substrate: 'Nucleoside (Base + Sugar) · Nucleotide (Base + Sugar + Phosphate)',
    reagent: 'Phosphodiester linkage (3′→5′) · Base pairing',
    product: 'DNA: β-D-2-deoxyribose + A,G,C,T | RNA: β-D-ribose + A,G,C,U',
    condition: 'A=T (2 H-bonds), G≡C (3 H-bonds); Chargaff: A=T, G=C in dsDNA',
    type: 'Nucleic Acids',
    mechanism: 'Adenine & Guanine are purines (double-ring); Cytosine, Thymine & Uracil are pyrimidines (single-ring). Base attaches to C-1′ of sugar; phosphate links C-3′ and C-5′. Hormones: Steroids (testosterone, estradiol), Polypeptides (insulin, glucagon), Amino acid derivatives (epinephrine, thyroxine).',
    hint1: 'Distinguish NucleoSIDE (no phosphate) from NucleoTIDE (has phosphate).',
    hint2: 'Thymine = 5-methyluracil (unique to DNA).',
    trick: 'CUT = Pyrimidines (single ring); AG = Purines (double ring).',
    trap: 'Sugar-base bond is N-glycosidic; sugar-phosphate backbone is phosphodiester.'
  },

  /* ---------- UNIT 20: PRACTICAL ORGANIC CHEMISTRY ---------- */
  {
    id: 'u20-lassaigne', chapterId: 'u20', name: 'Lassaigne’s Sodium Fusion Test (N, S, N+S, X, P)',
    syncTag: 'NCERT Core', citation: 'POC_Theory.pdf p.9–12 · Guardrail #24',
    substrate: 'Sodium fusion extract (Lassaigne filtrate)',
    reagent: 'FeSO₄/conc. H₂SO₄ (N) · Na-nitroprusside / Pb(OAc)₂ (S) · FeCl₃ (N+S) · HNO₃ + AgNO₃ (X) · Amm. molybdate (P)',
    product: 'N: Prussian blue Fe₄[Fe(CN)₆]₃ | S: Violet [Fe(CN)₅NOS]⁴⁻ / Black PbS | N+S: Blood-red [Fe(SCN)]²⁺ | Cl/Br/I: White/Pale-yellow/Yellow AgX | P: Canary yellow',
    condition: 'Boil with conc. HNO₃ BEFORE AgNO₃ to destroy interfering NaCN & Na₂S!',
    type: 'POC Elemental',
    mechanism: 'Na fuses organic covalent bonds into ionic salts (NaCN, Na₂S, NaX, NaSCN). Hydrazine (NH₂–NH₂) fails because it has zero carbon to make CN⁻; diazonium salts fail because N₂ gas escapes on gentle heating! With excess Na, NaSCN splits into NaCN + Na₂S.',
    hint1: 'Always check if N and S are BOTH present together (SCN⁻!).',
    hint2: 'Why is conc. HNO₃ added before AgNO₃ for halogens?',
    trick: 'N=Blue, S=Violet/Black, N+S=Blood-Red, P=Canary Yellow.',
    trap: 'GUARDRAIL #24: N+S together yields blood-red [Fe(SCN)]²⁺ (NOT Prussian blue unless excess Na is used)!'
  },
  {
    id: 'u20-tollens-fehling', chapterId: 'u20', name: 'Tollens’, Fehling’s, Schiff & NaHSO₃ Tests',
    syncTag: 'NCERT Core', citation: 'AldehydeKetoneAcid_Theory · Guardrail #14',
    substrate: 'Aliphatic aldehyde · Aromatic aldehyde · Ketone · HCOOH',
    reagent: '[Ag(NH₃)₂]⁺OH⁻ · Fehling A+B · Schiff reagent · sat. NaHSO₃',
    product: 'Tollens: Silver mirror (RCHO, ArCHO, HCOOH, reducing sugars) | Fehling: Brick-red Cu₂O (RCHO, HCOOH ONLY — ArCHO NEGATIVE!)',
    condition: 'Ketones fail Tollens, Fehling & Schiff! NaHSO₃ gives white crystalline ppt with RCHO & small methyl ketones (CH₃COR).',
    type: 'Distinguishing Test',
    mechanism: 'Benzaldehyde reduces Tollens’ (silver mirror) and gives magenta colour with Schiff & white adduct with NaHSO₃, yet FAILS Fehling’s test (no brick-red Cu₂O ppt). Diethyl ketone (C₂H₅COC₂H₅) and acetophenone fail NaHSO₃ due to steric hindrance.',
    hint1: 'Ask: Is the aldehyde aromatic (PhCHO) or aliphatic (RCHO)?',
    hint2: 'Also check α-hydroxyketones and HCOOH — they give positive Tollens’!',
    trick: 'Fehling fears Aromatic (PhCHO = −ve); Tollens talks to ALL aldehydes (+ HCOOH).',
    trap: 'GUARDRAIL #14: Benzaldehyde is NEGATIVE to Fehling’s test!'
  },
  {
    id: 'u20-lucas', chapterId: 'u20', name: 'Lucas Test (Distinguish 1°, 2°, 3° Alcohols)',
    syncTag: 'NCERT Core', citation: 'AlcoholEther_Theory.pdf · NCERT Ch. 7',
    substrate: 'Low-MW 1°, 2°, 3° Alcohol',
    reagent: 'anhyd. ZnCl₂ + conc. HCl (Lucas reagent)',
    product: '3°: Immediate turbidity | 2°: Turbidity in ~5 min | 1°: No turbidity at RT (only on heating)',
    condition: 'Rate depends on carbocation stability (SN1!)',
    type: 'Distinguishing Test',
    mechanism: 'Insoluble alkyl chloride R–Cl causes cloudiness/turbidity. Allylic and benzylic 1° alcohols ALSO give immediate turbidity because their carbocations are strongly resonance-stabilised!',
    hint1: 'Think SN1 carbocation stability: faster cation = faster cloudiness.',
    hint2: 'Watch out for benzyl alcohol — it mimics a 3° alcohol!',
    trick: '3° Instant, 2° Five min, 1° No cloud (room temp).',
    trap: 'Benzyl alcohol & allyl alcohol give IMMEDIATE turbidity even though they are 1°!'
  },
  {
    id: 'u20-iodoform', chapterId: 'u20', name: 'Iodoform (Haloform) Test',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf · Guardrail #17',
    substrate: 'CH₃CO– (methyl ketones, ethanal) OR CH₃CH(OH)– (ethanol, propan-2-ol)',
    reagent: 'I₂ + aq. NaOH (or NaOI), warm',
    product: 'CHI₃↓ (bright yellow ppt with antiseptic smell) + RCOONa',
    condition: 'Isolated C=C does NOT block iodoform! Esters/acids/amides (CH₃COOEt, CH₃COOH) fail!',
    type: 'Distinguishing Test',
    mechanism: 'Ethanol is oxidised in situ by NaOI to ethanal (CH₃CHO), which then undergoes tri-iodination + cleavage to yellow CHI₃. Mesityl oxide and pent-3-en-2-one stay positive because separate C=C doesn’t stop it.',
    hint1: 'Look for CH₃–C=O or CH₃–CH(OH)– unit (NOT attached to –OH/–OR/–NH₂).',
    hint2: 'Does methanol or propan-1-ol pass? NO! Only ethanol among 1° alcohols passes.',
    trick: 'Only 1 aldehyde (Ethanal) and 1 primary alcohol (Ethanol) give yellow CHI₃!',
    trap: 'GUARDRAIL #17: Acetic acid & ethyl acetate have CH₃CO– yet FAIL iodoform (resonance lowers α-H acidity)!'
  },
  {
    id: 'u20-hinsberg-carbyl', chapterId: 'u20', name: 'Hinsberg & Carbylamine Tests (Amines)',
    syncTag: 'NCERT Core', citation: 'Amines_Theory.pdf · Guardrail #23',
    substrate: '1°, 2° and 3° Amines',
    reagent: 'Hinsberg: C₆H₅SO₂Cl + aq. NaOH | Carbylamine: CHCl₃ + alc. KOH, Δ',
    product: 'Hinsberg: 1° → soluble salt | 2° → insoluble white ppt | 3° → no reaction (oily layer) | Carbylamine: ONLY 1° (aliphatic & aromatic) → foul-smelling R–NC!',
    condition: 'Modern NCERT replaces benzenesulphonyl chloride variant note with same reagent (C₆H₅SO₂Cl).',
    type: 'Distinguishing Test',
    mechanism: '1° amine forms N-alkylbenzenesulphonamide which retains an acidic N–H proton, dissolving in aq. NaOH. 2° amine forms N,N-dialkylbenzenesulphonamide with ZERO N–H → insoluble in NaOH! 3° amine lacks H on N → cannot react.',
    hint1: 'Count remaining N–H hydrogens after sulphonylation.',
    hint2: 'Carbylamine works on BOTH aliphatic 1° amines and aniline!',
    trick: 'Hinsberg: 1° Soluble, 2° Solid ppt, 3° Silent (no rxn).',
    trap: 'GUARDRAIL #23: 1° sulphonamide is alkali-SOLUBLE, 2° is alkali-INSOLUBLE — do NOT flip them!'
  },
  {
    id: 'u20-lab-preps', chapterId: 'u20', name: 'Key Unit 20 Lab Preparations',
    syncTag: 'NCERT Core', citation: 'NMC Unit 20 Practical Syllabus',
    substrate: 'Acetone/EtOH · Aniline · Acetanilide · Aniline + Diazonium',
    reagent: 'NaOI · Ac₂O/AcOH · conc. HNO₃/H₂SO₄ (288 K) · PhN₂⁺Cl⁻ + PhNH₂',
    product: 'Iodoform (CHI₃) · Acetanilide · p-Nitroacetanilide · Aniline yellow (p-aminoazobenzene)',
    condition: 'Purify acetanilide & p-nitroacetanilide by recrystallisation from hot water / ethanol',
    type: 'Lab Preparations',
    mechanism: '1. Iodoform: CH₃COCH₃ + NaOCl/KI → CHI₃ (yellow crystals). 2. Acetanilide: C₆H₅NH₂ + (CH₃CO)₂O → PhNHCOCH₃ (acetyl protection). 3. p-Nitroacetanilide: nitration of acetanilide at low temp (<283 K) keeps ortho tiny. 4. Aniline yellow: PhN₂⁺Cl⁻ + PhNH₂ (weakly acidic, pH 4–5) → yellow dye.',
    hint1: 'Always match dye colours: Aniline coupling = Yellow; Phenol coupling = Orange-Red.',
    hint2: 'Acetanilide prep is the first step in making clean p-nitroaniline!',
    trick: 'Phenol = Orange dye (basic pH 9–10); Aniline = Yellow dye (acidic pH 4–5).',
    trap: 'Do not confuse p-nitroacetanilide (pale yellow needles) with p-nitroaniline (bright yellow, obtained after hydrolysis).'
  }
];

/* Virtual POC Detective Lab Test Rack (Level 4) */
export const POC_TESTS = [
  { id: 'tollens', name: 'Tollens’', reagent: '[Ag(NH₃)₂]⁺OH⁻', tubeColor: '#94A3B8', positive: 'Silver mirror on tube walls', positiveHex: '#CBD5E1' },
  { id: 'fehling', name: 'Fehling’s', reagent: 'Fehling A + B, Δ', tubeColor: '#2563EB', positive: 'Brick-red Cu₂O precipitate', positiveHex: '#DC2626' },
  { id: 'lucas', name: 'Lucas', reagent: 'anhyd. ZnCl₂ / HCl', tubeColor: '#E2E8F0', positive: 'Cloudy turbidity (time matters!)', positiveHex: '#94A3B8' },
  { id: 'iodoform', name: 'Iodoform', reagent: 'I₂ / aq. NaOH, Δ', tubeColor: '#FDE68A', positive: 'Bright yellow CHI₃ precipitate', positiveHex: '#EAB308' },
  { id: 'hinsberg', name: 'Hinsberg', reagent: 'PhSO₂Cl / aq. NaOH', tubeColor: '#F1F5F9', positive: 'Soluble (1°) vs Insoluble ppt (2°)', positiveHex: '#64748B' },
  { id: 'carbylamine', name: 'Carbylamine', reagent: 'CHCl₃ / alc. KOH, Δ', tubeColor: '#CBD5E1', positive: 'Foul isocyanide odour (1° amine)', positiveHex: '#0F766E' },
  { id: 'fecl3', name: 'Neutral FeCl₃', reagent: 'aq. FeCl₃ (neutral)', tubeColor: '#F59E0B', positive: 'Violet / blue / green complex (phenol/enol)', positiveHex: '#7C3AED' },
  { id: 'azodye', name: 'Azo Dye', reagent: 'NaNO₂/HCl (0°C) + β-naphthol', tubeColor: '#FB923C', positive: 'Brilliant orange-red dye ppt (ArNH₂)', positiveHex: '#EA580C' },
  { id: 'br2water', name: 'Br₂ Water', reagent: 'aq. Br₂', tubeColor: '#D97706', positive: 'Decolourises (C=C/≡) / White ppt (phenol/aniline)', positiveHex: '#F8FAFC' },
  { id: 'baeyer', name: 'Baeyer’s', reagent: 'Cold dil. alk. KMnO₄', tubeColor: '#9333EA', positive: 'Purple fades → brown MnO₂ ppt (C=C/≡)', positiveHex: '#78350F' },
  { id: 'nahco3', name: 'NaHCO₃', reagent: 'sat. aq. NaHCO₃', tubeColor: '#F1F5F9', positive: 'Brisk CO₂ effervescence (–COOH)', positiveHex: '#38BDF8' },
  { id: 'schiff', name: 'Schiff’s', reagent: 'Rosaniline–SO₂', tubeColor: '#F1F5F9', positive: 'Pink / magenta colour restored (–CHO)', positiveHex: '#DB2777' },
  { id: 'nahso3', name: 'NaHSO₃', reagent: 'sat. NaHSO₃', tubeColor: '#F1F5F9', positive: 'White crystalline bisulfite adduct', positiveHex: '#E2E8F0' },
  { id: 'lassaigne', name: 'Lassaigne Fe³⁺', reagent: 'Na-extract + FeSO₄/FeCl₃', tubeColor: '#FBBF24', positive: 'Prussian blue (N) / Blood-red (N+S)', positiveHex: '#B91C1C' },
  { id: 'dnp', name: '2,4-DNP (Brady’s)', reagent: '2,4-dinitrophenylhydrazine', tubeColor: '#FDBA74', positive: 'Yellow/orange-red hydrazone ppt (>C=O)', positiveHex: '#EA580C' }
];

/* Detective Cases for Virtual POC Lab */
export const POC_CASES = [
  {
    id: 'case-benzaldehyde',
    clue: 'Aromatic liquid (C₇H₆O), bitter almond odour. Run lab tests to identify the unknown!',
    answer: 'Benzaldehyde (C₆H₅CHO)',
    options: ['Benzaldehyde (C₆H₅CHO)', 'Ethanal (CH₃CHO)', 'Acetophenone (PhCOCH₃)', 'Benzoic acid (PhCOOH)'],
    results: {
      tollens: { pos: true, text: 'POSITIVE: Crisp silver mirror deposited!' },
      fehling: { pos: false, text: 'NEGATIVE: Stays blue — NO brick-red Cu₂O ppt (Guardrail #14!).' },
      schiff: { pos: true, text: 'POSITIVE: Pink/magenta colour restored.' },
      nahso3: { pos: true, text: 'POSITIVE: White crystalline adduct forms.' },
      iodoform: { pos: false, text: 'NEGATIVE: No yellow ppt (lacks CH₃CO–).' },
      nahco3: { pos: false, text: 'NEGATIVE: No CO₂ effervescence.' },
      fecl3: { pos: false, text: 'NEGATIVE: No violet complex.' }
    },
    explanation: 'Passing Tollens’, Schiff & NaHSO₃ proves an aldehyde group, while failing Fehling’s nails it as an AROMATIC aldehyde (benzaldehyde)!'
  },
  {
    id: 'case-aniline',
    clue: 'Oily basic liquid (C₆H₇N), darkens in air. Deduce the functional group!',
    answer: 'Aniline (C₆H₅NH₂, 1° aromatic amine)',
    options: ['Aniline (C₆H₅NH₂)', 'N-Methylaniline (2°)', 'Phenol (C₆H₅OH)', 'Triethylamine (3°)'],
    results: {
      hinsberg: { pos: true, text: 'POSITIVE (1°): Forms sulphonamide SOLUBLE in aq. NaOH!' },
      carbylamine: { pos: true, text: 'POSITIVE: Foul-smelling phenyl isocyanide produced!' },
      azodye: { pos: true, text: 'POSITIVE: Brilliant orange-red azo dye with β-naphthol!' },
      br2water: { pos: true, text: 'POSITIVE: Immediate white ppt of 2,4,6-tribromoaniline.' },
      fecl3: { pos: false, text: 'NEGATIVE: No violet phenol colour.' },
      nahco3: { pos: false, text: 'NEGATIVE: No effervescence.' },
      lassaigne: { pos: true, text: 'POSITIVE (N only): Prussian blue colour!' }
    },
    explanation: 'Positive Azo Dye confirms primary aromatic amine; Carbylamine + alkali-soluble Hinsberg product double-confirm 1° amine (Guardrail #23).'
  },
  {
    id: 'case-tbutanol',
    clue: 'Volatile neutral liquid (C₄H₁₀O). Find whether it is a 1°, 2°, 3° alcohol or ether.',
    answer: 'tert-Butyl alcohol ((CH₃)₃COH, 3°)',
    options: ['tert-Butyl alcohol (3°)', 'Butan-2-ol (2°)', 'Butan-1-ol (1°)', 'Diethyl ether'],
    results: {
      lucas: { pos: true, text: 'POSITIVE (INSTANT!): Immediate cloudy white turbidity at room temp!' },
      iodoform: { pos: false, text: 'NEGATIVE: No CH₃CH(OH)– unit present.' },
      fecl3: { pos: false, text: 'NEGATIVE: Not phenolic.' },
      baeyer: { pos: false, text: 'NEGATIVE: Stays purple (no C=C/≡).' },
      br2water: { pos: false, text: 'NEGATIVE: No decolourisation.' },
      nahco3: { pos: false, text: 'NEGATIVE: Not carboxylic acid.' }
    },
    explanation: 'Immediate Lucas turbidity + negative iodoform eliminates butan-2-ol (5 min, +iodoform) and butan-1-ol (no room-temp cloudiness).'
  },
  {
    id: 'case-thiourea',
    clue: 'Organic unknown containing BOTH Nitrogen AND Sulphur fused with standard sodium.',
    answer: 'N + S Compound (e.g., Thiourea, H₂N–CS–NH₂)',
    options: ['N + S Compound (NaSCN formed)', 'Only Nitrogen Compound (Aniline)', 'Carboxylic Acid', 'Phenol'],
    results: {
      lassaigne: { pos: true, text: 'BLOOD-RED colour with FeCl₃ due to [Fe(SCN)]²⁺ (Guardrail #24!).' },
      nahco3: { pos: false, text: 'NEGATIVE: No CO₂ gas.' },
      fecl3: { pos: false, text: 'No violet phenolic colour (wait — blood-red only with Na-fusion extract!).' },
      lucas: { pos: false, text: 'NEGATIVE: No turbidity.' }
    },
    explanation: 'When N and S coexist in standard Lassaigne fusion, NaSCN forms and turns Fe³⁺ blood-red ([Fe(SCN)]²⁺).'
  },
  {
    id: 'case-salicylic',
    clue: 'White crystalline aromatic solid (C₇H₆O₃), used as aspirin precursor.',
    answer: 'Salicylic acid (2-hydroxybenzoic acid)',
    options: ['Salicylic acid (o-HO–C₆H₄–COOH)', 'Benzoic acid', 'Phenol', 'Salicylaldehyde'],
    results: {
      fecl3: { pos: true, text: 'POSITIVE: Intense violet colour (phenolic –OH present!).' },
      nahco3: { pos: true, text: 'POSITIVE: Brisk CO₂ effervescence (–COOH present!).' },
      tollens: { pos: false, text: 'NEGATIVE: No silver mirror (no –CHO).' },
      iodoform: { pos: false, text: 'NEGATIVE: No yellow ppt.' },
      br2water: { pos: true, text: 'POSITIVE: White ppt formed.' }
    },
    explanation: 'Positive neutral FeCl₃ proves phenolic –OH AND positive NaHCO₃ effervescence proves –COOH — uniquely identifying salicylic acid!'
  },
  {
    id: 'case-acetone',
    clue: 'Pleasant-smelling solvent (C₃H₆O), miscible with water.',
    answer: 'Propanone / Acetone (CH₃COCH₃)',
    options: ['Propanone (CH₃COCH₃)', 'Propanal (CH₃CH₂CHO)', 'Pentan-3-one', 'Ethanol'],
    results: {
      iodoform: { pos: true, text: 'POSITIVE: Bright yellow CHI₃ precipitate!' },
      nahso3: { pos: true, text: 'POSITIVE: White crystalline bisulfite adduct!' },
      tollens: { pos: false, text: 'NEGATIVE: No silver mirror (ketone).' },
      fehling: { pos: false, text: 'NEGATIVE: Stays blue (ketone).' },
      schiff: { pos: false, text: 'NEGATIVE: No pink colour.' }
    },
    explanation: 'Negative Tollens’/Fehling’s/Schiff rules out aldehydes; positive Iodoform + NaHSO₃ identifies methyl ketone (acetone)!'
  }
];
