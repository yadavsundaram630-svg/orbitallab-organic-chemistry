/* =====================================================================
   data/class11_data.js
   Unit 13: Purification & Characterisation (POC_Theory.pdf)
   Unit 14: IUPAC, Isomerism & GOC (StereoisomerismVDSir, StructuralIsomerism, GOC_Theory)
   Unit 15: Hydrocarbons (Hydrocarbon_Theory.pdf)
   Zero placeholders. Strict guardrails #1, #2 enforced.
   ===================================================================== */

export const CLASS11_CARDS = [
  /* ---------- UNIT 13: PURIFICATION & QUANTITATIVE ---------- */
  {
    id: 'u13-sublimation', chapterId: 'u13', name: 'Sublimation',
    syncTag: 'NCERT Core', citation: 'POC_Theory.pdf p.2 · NCERT Class 11 Unit 13',
    substrate: 'Volatile solid (camphor, naphthalene, benzoic acid, I₂)',
    reagent: 'Gentle heating (no liquid phase)',
    product: 'Sublimed pure solid on cool surface',
    condition: 'Sublimable vs non-sublimable impurities',
    type: 'Purification',
    mechanism: 'Solid → Vapour → Solid without melting; separates volatile organic solids from non-volatile impurities.',
    hint1: 'Phase change skips the liquid state.',
    hint2: 'Classic NEET examples: camphor, naphthalene, anthracene, benzoic acid.',
    trick: 'CNAB: Camphor, Naphthalene, Anthracene, Benzoic acid.',
    trap: null
  },
  {
    id: 'u13-distillation', chapterId: 'u13', name: 'Distillation Methods Matrix',
    syncTag: 'NCERT Core', citation: 'POC_Theory.pdf p.3–5 · NCERT Class 11 Unit 13',
    substrate: 'Liquid mixtures (BP diff > 25 K vs close BP vs decomposes vs steam-volatile)',
    reagent: 'Simple / Fractional / Reduced Pressure / Steam Distillation',
    product: 'Separated pure liquid fractions',
    condition: 'CHCl₃ (334 K) + Aniline (457 K) → Simple; Glycerol → Vacuum; Aniline + H₂O → Steam',
    type: 'Purification',
    mechanism: 'Simple: Δbp large (CHCl₃/aniline, ether/toluene). Fractional: Δbp small (crude oil, acetone/MeOH). Vacuum: prevents decomposition (glycerol in soap industry). Steam: immiscible with water & steam volatile (aniline, o-nitrophenol).',
    hint1: 'Check boiling-point gap AND whether the liquid decomposes before boiling.',
    hint2: 'Glycerol decomposes at its normal bp (563 K) → lower external pressure!',
    trick: 'Aniline + H₂O = Steam; o- vs p-nitrophenol = Steam distillation (o-distils first!).',
    trap: 'Do NOT use simple distillation for o-nitrophenol + p-nitrophenol separation in water; use steam distillation.'
  },
  {
    id: 'u13-chromatography', chapterId: 'u13', name: 'Chromatography & Retardation Factor (Rf)',
    syncTag: 'NCERT Core', citation: 'POC_Theory.pdf p.6–8 · NCERT Class 11 Unit 13',
    substrate: 'Coloured/colourless organic mixtures (amino acids, plant pigments)',
    reagent: 'Column / TLC (Adsorption) · Paper (Partition)',
    product: 'Separated bands with Rf = (distance moved by substance) / (distance moved by solvent front)',
    condition: 'Stationary phase: Silica gel / Alumina (TLC) or trapped H₂O (Paper)',
    type: 'Purification',
    mechanism: 'Adsorption chromatography (Column, TLC) separates by differential adsorption strength. Partition chromatography (Paper) separates by continuous differential partitioning between two liquid phases (water trapped in cellulose vs mobile organic solvent).',
    hint1: 'Remember TLC vs Paper mechanism difference.',
    hint2: '0 ≤ Rf ≤ 1 always; more polar compounds stick harder to polar silica gel → smaller Rf.',
    trick: 'P-P = Paper is Partition; C-T-A = Column & TLC are Adsorption.',
    trap: 'Colourless TLC spots need UV light or I₂ chamber (or ninhydrin for amino acids).'
  },
  {
    id: 'u13-quant-formulas', chapterId: 'u13', name: 'Dumas, Kjeldahl & Carius Formulas',
    syncTag: 'Notes Extra / Trick', citation: 'POC_Theory.pdf p.12–19 · NCERT Class 11 Unit 13',
    substrate: 'Organic compound mass m (g)',
    reagent: 'Dumas (CuO → N₂) · Kjeldahl (H₂SO₄ → NH₃) · Carius (HNO₃ + AgNO₃ / BaCl₂)',
    product: '%N, %X (Cl/Br/I), %S, %P calculated quantitatively',
    condition: 'Kjeldahl FAILS for nitro (–NO₂), azo (–N=N–) & ring N (pyridine)',
    type: 'Quantitative Analysis',
    mechanism: 'Liebig %C = (12/44)×(mCO₂/m)×100; %H = (2/18)×(mH₂O/m)×100. Dumas %N = (28×V_STP)/(22400×m)×100. Kjeldahl %N = (1.4×N×V)/m (or 1.4×M×2(V₁−V₂/2)/m for H₂SO₄). Carius %Cl = (35.5/143.5)×(mAgCl/m)×100; %Br = (80/188)×(mAgBr/m)×100; %I = (127/235)×(mAgI/m)×100; %S = (32/233)×(mBaSO₄/m)×100.',
    hint1: 'Check if compound has nitro, azo or pyridine-ring N before applying Kjeldahl.',
    hint2: 'Remember 1 g-equiv of NH₃ = 14 g N → 1.4 × N × V / m.',
    trick: 'AgCl=143.5, AgBr=188, AgI=235, BaSO₄=233, Mg₂P₂O₇=222 (P has 62/222!).',
    trap: 'Kjeldahl method CANNOT be used for nitrobenzene, azobenzene, or pyridine!'
  },

  /* ---------- UNIT 14: IUPAC, ISOMERISM & GOC ---------- */
  {
    id: 'u14-iupac-priority', chapterId: 'u14', name: 'IUPAC Principal Functional Group Priority',
    syncTag: 'NCERT Core', citation: 'NCERT Class 11 Unit 14',
    substrate: 'Polyfunctional organic molecule',
    reagent: 'Lowest-locant rule + Principal group suffix',
    product: 'Prefix + Root + Primary suffix (an/en/yn) + Secondary suffix',
    condition: '–COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C > –X/–NO₂/–OR',
    type: 'IUPAC',
    mechanism: 'Select longest chain containing the principal functional group (even if shorter than another carbon chain!), then maximum multiple bonds, then lowest set of locants, then alphabetical order for tie-breaking.',
    hint1: 'Always give the highest-priority functional group the lowest possible number.',
    hint2: 'Halogens (–Cl, –Br), –NO₂, and –OR are ALWAYS prefixes, never suffixes.',
    trick: 'Carboxylic Acid → Sulphonic → Ester → Acid Chloride → Amide → Cyanide → Aldehyde → Ketone → Alcohol → Amine.',
    trap: 'When –COOH is attached to a ring, use suffix "-carboxylic acid" (carbon NOT counted in ring!).'
  },
  {
    id: 'u14-structural-iso', chapterId: 'u14', name: 'Structural Isomerism Types',
    syncTag: 'NCERT Core', citation: 'StructuralIsomerism_Theory.pdf · NCERT Unit 14',
    substrate: 'Same molecular formula, different connectivity',
    reagent: 'Chain / Position / Functional / Metamerism / Tautomerism / Ring-Chain',
    product: 'Structural isomers (C₅H₁₂ = 3; C₆H₁₄ = 5; C₄H₁₀O = 4 alcohols + 3 ethers)',
    condition: 'Functional priority check: Chain vs Position (never ignore Ring-Chain!)',
    type: 'Isomerism',
    mechanism: 'Chain: different parent carbon skeleton. Position: different locant of substituent/multiple bond/FG. Functional: different FG (alcohol/ether, aldehyde/ketone, acid/ester, cyanide/isocyanide, 1°/2°/3° amines). Metamerism: different alkyl groups flanking divalent O/S/NH/CO. Tautomerism: rapid dynamic equilibrium (keto-enol via α-H shift).',
    hint1: 'Count alkene/ether/ester alkyl groups on BOTH sides of the bridging heteroatom for metamerism.',
    hint2: 'Propyne and allene are functional isomers (StructuralIsomerism_Theory.pdf).',
    trick: 'Priority order when naming isomer type: R-F-M-C-P (Ring-Chain > Tautomer > Functional > Metamer > Chain > Position).',
    trap: 'Alkyl halides do NOT show functional isomerism; 1°, 2°, 3° amines ARE functional isomers of each other!'
  },
  {
    id: 'u14-stereoisomerism', chapterId: 'u14', name: 'Stereoisomerism (E/Z, R/S, Optical & Meso)',
    syncTag: 'Notes Extra / Trick', citation: 'StereoisomerismVDSirCleaned.pdf (54p) · NCERT Unit 14',
    substrate: 'Same connectivity, different spatial arrangement ("Space में Arrangement")',
    reagent: 'CIP Priority (Z/E & R/S) · Plane of Symmetry (POS) · Centre of Symmetry (COS)',
    product: 'Enantiomers (non-superimposable mirror images), Diastereomers, or Meso (optically inactive)',
    condition: 'Unsymmetrical: 2ⁿ; Symmetrical even n: 2ⁿ⁻¹ + 2^(n/2 − 1); odd n: opt. active = 2ⁿ⁻¹ − 2^((n−1)/2), meso = 2^((n−1)/2)',
    type: 'Stereoisomerism',
    mechanism: 'Configurational (permanent, bond breaking needed): Geometrical (restricted rotation, different groups on each C) + Optical (chiral/dissymmetric, lacks POS & COS). Conformational (temporary, free C–C sigma rotation): ethane staggered > eclipsed (12.5 kJ/mol barrier); butane anti > gauche > eclipsed (H–Me) > fully eclipsed (Me–Me).',
    hint1: 'Always check for internal mirror plane (POS) or centre of inversion (COS) — even with 2 chiral centres, tartaric acid meso form is optically INACTIVE!',
    hint2: 'VD Sir rule: lowest CIP priority group on vertical dash → clockwise = R, anticlockwise = S; on horizontal wedge → REVERSE the result!',
    trick: 'V = Valid (vertical as-is), H = Flip (horizontal swap R↔S).',
    trap: 'Chiral molecule does NOT always require a chiral carbon (e.g., suitably substituted allenes & biphenyls with restricted rotation are optically active!).'
  },
  {
    id: 'u14-electronic-effects', chapterId: 'u14', name: 'Electronic Effects (+I/−I, +M/−M, Hyperconjugation)',
    syncTag: 'NCERT Core', citation: 'GOC_Theory.pdf p.4–18 · NCERT Unit 14',
    substrate: 'Polarised σ-bonds or conjugated π/lone-pair systems',
    reagent: 'Inductive (permanent, σ) · Resonance/Mesomeric (permanent, π/lp) · Hyperconjugation (no-bond resonance) · Electromeric (temporary)',
    product: 'Charge dispersal determining stability, acidity, basicity & EAS directing power',
    condition: 'Usual strength order: Resonance (M) > Hyperconjugation (H) > Inductive (I) [Exception: halogens on benzene!]',
    type: 'GOC',
    mechanism: '−I order: –NF₃⁺ > –NR₃⁺ > –NH₃⁺ > –NO₂ > –CN > –COOH > –F > –Cl > –Br > –I > –OH > –Ph. +M order: –O⁻ > –NH₂ > –NHR > –NR₂ > –OH > –OR > –NHCOR > –Cl. −M order: –NO₂ > –CN > –CHO > –COR > –COOH > –COOR. Hyperconjugation depends directly on α-H count adjacent to C⁺, C•, or C=C.',
    hint1: 'Mesomeric effect works at ortho and para positions ONLY — zero at meta!',
    hint2: 'Does Inductive effect weaken with distance? YES — practically negligible beyond C-3.',
    trick: 'I drops off fast with distance; M travels the whole conjugated highway equally.',
    trap: 'Halogens on benzene: −I > +M for reactivity (deactivating), yet +M > −I for orientation (o,p-directing)!'
  },
  {
    id: 'u14-bond-fission', chapterId: 'u14', name: 'Bond Fission, Electrophiles & Nucleophiles',
    syncTag: 'NCERT Core', citation: 'GOC_Theory.pdf p.1–4 · NCERT Unit 14',
    substrate: 'Covalent C–X / C–C bond',
    reagent: 'Homolytic (hν/Δ/peroxide/non-polar) vs Heterolytic (polar solvent/ionic)',
    product: 'Free radicals (homolytic) vs Carbocation + Carbanion (heterolytic)',
    condition: 'E⁺ = electron-deficient (NO₂⁺, Cl⁺, R⁺, BF₃, AlCl₃, SO₃, :CCl₂); Nu⁻ = e⁻-rich (OH⁻, CN⁻, NH₃, H₂O, alkenes, RMgX)',
    type: 'GOC',
    mechanism: 'Homolytic cleavage uses fish-hook (single-headed) half arrows (1 e⁻ each); heterolytic cleavage uses full double-headed curved arrow (2 e⁻ pair). Ambident nucleophiles (CN⁻, NO₂⁻, SCN⁻) possess two donor atoms.',
    hint1: 'Check if central atom has empty orbital or incomplete octet (Lewis acid = electrophile).',
    hint2: 'NH₄⁺ and H₃O⁺ have full octets and NO empty orbital — they are NOT electrophiles in standard EAS!',
    trick: 'HELPer: Homolytic = Equal split (fish-hook) → Radicals.',
    trap: 'SO₃, CO₂, and :CCl₂ are NEUTRAL electrophiles (commonly mistaken as non-electrophiles!).'
  },
  {
    id: 'u14-aromaticity', chapterId: 'u14', name: 'Hückel Aromaticity Rules (4n + 2)π',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · NCERT Unit 15',
    substrate: 'Cyclic conjugated polyenes / ions',
    reagent: 'Planarity + Complete cyclic conjugation + π-electron count',
    product: 'Aromatic (4n+2)π · Anti-aromatic (4n)π · Non-aromatic (broken conjugation / non-planar)',
    condition: 'n = 0,1,2... → 2, 6, 10, 14π aromatic | 4, 8, 12π anti-aromatic (if planar)',
    type: 'GOC',
    mechanism: 'Examples: Aromatic = Benzene (6π), Cyclopropenyl cation (2π), Cyclopentadienyl anion (6π), Tropylium cation (6π), Pyrrole/Furan/Thiophene (6π). Anti-aromatic = Cyclobutadiene (4π), Cyclopentadienyl cation (4π). Non-aromatic = Cyclooctatetraene (tub-shaped, non-planar!).',
    hint1: 'Remember only ONE lone pair per heteroatom contributes if it completes the aromatic sextet.',
    hint2: 'Check planarity FIRST: COT (C₈H₈) bends into a tub to AVOID becoming anti-aromatic!',
    trick: '2, 6, 10, 14 = Hero (Aromatic); 4, 8 = Zero stability (Anti-aromatic).',
    trap: 'In pyridine, the N lone pair is in an sp² orbital perpendicular to the π-ring — it is NOT counted in the 6π sextet (so pyridine is strongly basic compared to pyrrole!).'
  },

  /* ---------- UNIT 15: HYDROCARBONS ---------- */
  {
    id: 'u15-wurtz', chapterId: 'u15', name: 'Wurtz Reaction',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf p.2 · NCERT Unit 15',
    substrate: '2 R–X (alkyl halide, 1°/Me best)',
    reagent: '2 Na / dry ether',
    product: 'R–R (symmetrical alkane with double carbons) + 2 NaX',
    condition: 'Dry ether (must exclude water, else Na reacts violently)',
    type: 'Alkane Prep',
    mechanism: 'Proceeds via free radical / organosodium coupling. Unsymmetrical R–X + R′–X yields messy mixture of R–R, R′–R′, and R–R′. Methane (CH₄) cannot be prepared. 3° alkyl halides give predominantly alkene (dehydrohalogenation/disproportionation).',
    hint1: 'Count carbons — Wurtz DOUBLES the carbon chain!',
    hint2: 'Why dry ether? Sodium reacts explosively with protic solvents like water or alcohol.',
    trick: 'Wurtz = Double symmetrical alkane (NO methane!).',
    trap: 'tert-Butyl bromide + Na/dry ether fails to give 2,2,3,3-tetramethylbutane cleanly — gives alkene.'
  },
  {
    id: 'u15-kolbe-elec', chapterId: 'u15', name: 'Kolbe Electrolysis',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf p.4 · NCERT Unit 15',
    substrate: '2 RCOONa (aq. sodium/potassium salt of carboxylic acid)',
    reagent: 'Electric current (electrolysis)',
    product: 'R–R + 2 CO₂ (Anode) | H₂ + 2 NaOH (Cathode)',
    condition: 'pH of solution increases gradually due to NaOH formation',
    type: 'Alkane Prep',
    mechanism: 'At anode: RCOO⁻ loses e⁻ → RCOO• → R• + CO₂; two R• couple to R–R. Methane CANNOT be prepared (CH₃COONa gives ethane!).',
    hint1: 'Anode loses electrons (oxidation); free radicals form and dimerise.',
    hint2: 'Use Kolbe on succinate → ethene; maleate/fumarate → ethyne!',
    trick: 'Anode = R–R + CO₂ ("ARC"); Cathode = H₂ + NaOH.',
    trap: 'Do NOT confuse Kolbe Electrolysis with Kolbe-Schmidt (phenol + CO₂/NaOH → salicylic acid).'
  },
  {
    id: 'u15-sodalime', chapterId: 'u15', name: 'Soda-Lime Decarboxylation',
    syncTag: 'Conflict / Verify Alert', citation: 'AllReactions.pdf #44 (typo NaOH/CHO) vs NCERT Unit 15',
    substrate: 'RCOONa',
    reagent: 'NaOH + CaO (3:1 soda lime), Δ',
    product: 'R–H (1 carbon LESS than acid salt) + Na₂CO₃',
    condition: 'CaO keeps NaOH dry and prevents fusion with glass',
    type: 'Alkane Prep',
    mechanism: 'Carbanion intermediate (R⁻) abstracts H⁺; faster when electron-withdrawing groups stabilise R⁻. Note: AllReactions.pdf #44 prints "NaOH/CHO" — verified PDF typo for NaOH/CaO.',
    hint1: 'Step-down reaction: count how many carbons are lost as Na₂CO₃.',
    hint2: 'β-Keto acids decarboxylate easily on simple heating without soda lime!',
    trick: 'Soda-lime = NaOH + CaO (cuts 1 carbon off!).',
    trap: 'CONFLICT ALERT: AllReactions.pdf #44 wrote "NaOH/CHO" — always write NaOH + CaO in exams.'
  },
  {
    id: 'u15-peroxide', chapterId: 'u15', name: 'Markovnikov vs Peroxide (Kharasch) Effect',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · Guardrail #1',
    substrate: 'Unsymmetrical alkene (e.g., propene, CH₃CH=CH₂)',
    reagent: 'HBr (dark/polar) vs HBr + Organic Peroxide (R₂O₂ / hν)',
    product: '2-Bromopropane (Markovnikov) vs 1-Bromopropane (Anti-Markovnikov)',
    condition: 'Anti-Markovnikov ONLY for HBr + Peroxide; HCl & HI + peroxide STAY Markovnikov!',
    type: 'Alkene Addition',
    mechanism: 'Without peroxide: electrophilic addition via most stable carbocation (2° > 1°, rearrangements allowed!). With HBr + peroxide: free-radical chain via more stable 2° carbon radical (Br• attacks terminal C, NO carbocation rearrangement).',
    hint1: 'Check the halogen FIRST — is it HBr, HCl, or HI?',
    hint2: 'Both propagation steps are exothermic ONLY for HBr + peroxide.',
    trick: 'Only HBr listens to Peroxide ("P-B": Peroxide loves Bromine only!).',
    trap: 'GUARDRAIL #1: Propene + HCl + Peroxide → STILL 2-chloropropane (Markovnikov)!'
  },
  {
    id: 'u15-hydration-hbo', chapterId: 'u15', name: 'Alkene Hydration: H₃O⁺ vs Hydroboration-Oxidation',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · Guardrail #2',
    substrate: 'Unsymmetrical alkene (e.g., 3-methylbut-1-ene or propene)',
    reagent: 'H₂O / H⁺ (H₃O⁺) vs (i) B₂H₆ / THF (ii) H₂O₂, OH⁻',
    product: 'Markovnikov alcohol (rearranged if possible) vs Anti-Markovnikov alcohol (syn, NO rearrangement)',
    condition: 'HBO gives syn addition of H and OH with retention of skeleton',
    type: 'Alkene Addition',
    mechanism: 'Acid hydration forms a carbocation → 1,2-hydride/methyl shift occurs (e.g. 3-methylbut-1-ene → 2-methylbutan-2-ol!). HBO goes via concerted 4-membered transition state → ZERO carbocation, ZERO rearrangement, pure anti-Markovnikov.',
    hint1: 'Ask: Does this path pass through a carbocation intermediate?',
    hint2: 'HBO places H on the more substituted C and OH on the less substituted C.',
    trick: 'H₃O⁺ = C⁺ (rearranges, Mark); B₂H₆/H₂O₂ = Concerted (NO shift, Anti-Mark, Syn).',
    trap: 'GUARDRAIL #2: Never shift methyl/hydride during hydroboration-oxidation!'
  },
  {
    id: 'u15-ozonolysis', chapterId: 'u15', name: 'Reductive Ozonolysis',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · NCERT Unit 15',
    substrate: 'Alkene (R¹R²C=CR³R⁴)',
    reagent: '(i) O₃ (ii) Zn + H₂O (or (CH₃)₂S)',
    product: 'R¹R²C=O + O=CR³R⁴ (cleanly cleaves C=C)',
    condition: 'Without Zn (oxidative: H₂O₂), aldehydes oxidise further to carboxylic acids!',
    type: 'Alkene Cleavage',
    mechanism: 'O₃ adds to form unstable molozonide → rearranges to ozonide → Zn/H₂O reduces O–O bond to give two carbonyl fragments (each =C gets an =O).',
    hint1: 'Snip the C=C double bond mentally and cap both ends with =O.',
    hint2: 'Work backwards to find the alkene: delete two =O atoms and join those carbons with =.',
    trick: 'Cut C=C, paste O= + =O!',
    trap: 'Cyclic alkene ozonolysis gives ONE open-chain dicarbonyl molecule (do not split into two pieces!).'
  },
  {
    id: 'u15-alkyne-red', chapterId: 'u15', name: 'Partial Alkyne Reduction: Lindlar vs Birch',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · NCERT Unit 15',
    substrate: 'Internal alkyne (R–C≡C–R)',
    reagent: 'H₂ / Pd-BaSO₄ (Lindlar, quinoline) vs Na / liq. NH₃ (Birch)',
    product: 'cis-Alkene (syn addition) vs trans-Alkene (anti addition)',
    condition: 'H₂/Pd-C or Ni reduces completely to alkane!',
    type: 'Alkyne Reduction',
    mechanism: 'Lindlar catalyst poisons Pd with BaSO₄/quinoline/S so reaction stops at cis-alkene (both H add from catalyst face). Na/liq. NH₃ runs via single-electron transfer radical anion → trans-alkene (minimises R–R repulsion).',
    hint1: 'Metal surface (Pd) = both H from same side (syn → cis).',
    hint2: 'Dissolving metal (Na/liq. NH₃) = opposite sides (anti → trans).',
    trick: 'Lindlar = cis (L-C: Like sides); Birch (Na/NH₃) = trans ("B-T": opposite sides).',
    trap: 'H₂ / Lindlar stops at alkene; plain H₂ / Ni, Pt, or Pd goes all the way to alkane.'
  },
  {
    id: 'u15-eas-benzene', chapterId: 'u15', name: 'Benzene EAS & Activating/Deactivating Order',
    syncTag: 'NCERT Core', citation: 'Hydrocarbon_Theory.pdf · NCERT Unit 15',
    substrate: 'Benzene (C₆H₆)',
    reagent: 'HNO₃/H₂SO₄ (NO₂⁺) · Cl₂/FeCl₃ (Cl⁺) · SO₃/H₂SO₄ · RCl/AlCl₃ · RCOCl/AlCl₃',
    product: 'Nitrobenzene · Chlorobenzene · Benzenesulphonic acid · Alkylbenzene · Acylbenzene',
    condition: 'Friedel-Crafts fails on strongly deactivated rings (–NO₂, –CN, –CHO, –COOH) and on aniline!',
    type: 'Aromatic EAS',
    mechanism: 'Generation of E⁺ → slow formation of resonance-stabilised arenium (σ-complex / Wheland) intermediate → fast loss of H⁺ restoring aromaticity.',
    hint1: 'Check if substituent donates (+M/+H/+I → o,p-directing) or withdraws (−M/−I → meta-directing).',
    hint2: 'Halogens are the ONLY o,p-directing deactivating groups!',
    trick: 'Friedel-Crafts alkylation can rearrange carbocation (n-PrCl → isopropylbenzene!); use acylation + Clemmensen for straight chains.',
    trap: 'Polyalkylation occurs in FC alkylation; FC acylation stops cleanly at mono-acyl product!'
  }
];

/* Quantitative Formula Templates (Unit 13 + Isomer/DU Counters) */
export const QUANT_TEMPLATES = {
  dumas: {
    title: 'Dumas Method (% Nitrogen)',
    formula: '%N = (28 × V<sub>STP</sub> × 100) / (22400 × m)',
    note: 'Convert V₁, P₁ (P_total − aqueous tension), T₁ to V_STP via P₁V₁/T₁ = P₀V₀/T₀.'
  },
  kjeldahl: {
    title: 'Kjeldahl Method (% Nitrogen)',
    formula: '%N = (1.4 × M<sub>eq</sub> × V<sub>acid used</sub>) / m',
    note: 'For H₂SO₄ (dibasic), normality N = 2 × M. Fails for –NO₂, –N=N–, and ring N (pyridine).'
  },
  cariusHalogen: {
    title: 'Carius Method (% Cl / % Br / % I)',
    formula: '%X = (Atomic mass of X / Molar mass of AgX) × (m<sub>AgX</sub> / m) × 100',
    note: 'Cl: 35.5 / 143.5 · Br: 80 / 188 · I: 127 / 235'
  },
  cariusSulphur: {
    title: 'Carius Method (% Sulphur)',
    formula: '%S = (32 / 233) × (m<sub>BaSO₄</sub> / m) × 100',
    note: 'BaSO₄ molar mass = 137 + 32 + 64 = 233 g/mol.'
  },
  cariusPhosphorus: {
    title: 'Carius Method (% Phosphorus)',
    formula: '%P = (62 / 222) × (m<sub>Mg₂P₂O₇</sub> / m) × 100',
    note: 'Two P atoms per Mg₂P₂O₇ → 2×31 = 62 / 222.'
  },
  duFormula: {
    title: 'Degree of Unsaturation (DU / DBE)',
    formula: 'DU = C + 1 − (H + X − N) / 2',
    note: 'Each π-bond or ring adds +1 DU. Benzene ring = 4 DU (1 ring + 3 π). O and S are ignored.'
  }
};

/* Interactive IUPAC & Alpha-H Drills */
export const IUPAC_DRILLS = [
  {
    id: 'iupac-1',
    formula: 'CH<sub>3</sub>–CH(OH)–CH<sub>2</sub>–CH(CH<sub>3</sub>)–CHO',
    longestChain: 5,
    principalGroup: '–CHO (al, C-1)',
    options: ['4-Hydroxy-2-methylpentanal', '2-Hydroxy-4-methylpentanal', '4-Methyl-2-hydroxypentanal', '3-Methyl-5-oxopentan-2-ol'],
    answer: 0,
    steps: 'Principal FG is –CHO (beats –OH) → number C-1 at –CHO. Chain = 5C (pentanal). Substituents: 2-methyl, 4-hydroxy. Alphabetical: hydroxy before methyl → 4-Hydroxy-2-methylpentanal.'
  },
  {
    id: 'iupac-2',
    formula: 'CH<sub>3</sub>–CO–CH<sub>2</sub>–CH=CH–COOH',
    longestChain: 6,
    principalGroup: '–COOH (oic acid, C-1)',
    options: ['5-Oxohex-2-enoic acid', '2-Oxohex-4-enoic acid', '5-Ketohex-3-enoic acid', '1-Carboxypent-1-en-4-one'],
    answer: 0,
    steps: '–COOH is C-1 (highest priority). Double bond starts at C-2 (hex-2-enoic acid). Ketone at C-5 takes prefix "oxo" → 5-Oxohex-2-enoic acid.'
  },
  {
    id: 'iupac-3',
    formula: 'CH<sub>2</sub>=CH–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH<sub>2</sub>–OH',
    longestChain: 5,
    principalGroup: '–OH (ol, C-1)',
    options: ['3-Methylpent-4-en-1-ol', '3-Methylpent-1-en-5-ol', '2-Vinylbutan-1-ol', '3-Methylpent-4-enol-1'],
    answer: 0,
    steps: '–OH beats C=C in priority → C-1 attached to –OH. Methyl at C-3, double bond at C-4 → 3-Methylpent-4-en-1-ol.'
  },
  {
    id: 'iupac-4',
    formula: 'Cl–CH<sub>2</sub>–CH(Br)–CH=CH<sub>2</sub>',
    longestChain: 4,
    principalGroup: 'C=C (ene, C-1)',
    options: ['3-Bromo-4-chlorobut-1-ene', '2-Bromo-1-chlorobut-3-ene', '4-Chloro-3-bromobut-1-ene', '1-Chloro-2-bromobut-3-ene'],
    answer: 0,
    steps: 'Alkene (C=C) gets lowest locant (C-1) over halogens (always prefixes). At C-3: bromo, C-4: chloro. Alphabetical: B before C → 3-Bromo-4-chlorobut-1-ene.'
  }
];

export const ALPHA_H_DRILLS = [
  { id: 'ah-1', species: '(CH<sub>3</sub>)<sub>2</sub>C=CH–CH<sub>3</sub>', count: 9, note: '3 methyl groups on alkene carbons = 3+3+3 = 9 α-H (high hyperconjugation stability).' },
  { id: 'ah-2', species: '(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>', count: 9, note: 'Three methyl groups adjacent to C⁺ = 9 α-H.' },
  { id: 'ah-3', species: 'CH<sub>3</sub>–CH=CH–CH<sub>3</sub>', count: 6, note: 'Two terminal methyl groups = 6 α-H.' },
  { id: 'ah-4', species: 'C<sub>6</sub>H<sub>5</sub>–CH(CH<sub>3</sub>)<sub>2</sub> (cumene)', count: 1, note: 'Benzylic carbon has 1 α-H (note: that 1 α-H is why KMnO₄ oxidises cumene to benzoic acid!).' },
  { id: 'ah-5', species: 'CH<sub>3</sub>–C(CH<sub>3</sub>)<sub>2</sub>–CH=CH<sub>2</sub>', count: 0, note: 'C-3 is quaternary (zero H attached to α-carbon!) → 0 α-H.' },
  { id: 'ah-6', species: '(CH<sub>3</sub>)<sub>2</sub>C=C(CH<sub>3</sub>)<sub>2</sub>', count: 12, note: 'Four methyl groups attached to C=C = 12 α-H (maximum hyperconjugation!).' }
];
