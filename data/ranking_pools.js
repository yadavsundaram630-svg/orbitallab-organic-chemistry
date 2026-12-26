/* =====================================================================
   data/ranking_pools.js
   Acidic/Basic strength, Carbocation/Carbanion/Radical stability,
   SN1/SN2 rates, Alkene stability, and Physical Property Trend data.
   All orders strictly respect the 25 chemistry accuracy guardrails.
   ===================================================================== */

export const RANKING_POOLS = [
  {
    id: 'rank-carbocation',
    chapterId: 'u14',
    title: 'Carbocation Stability (Decreasing)',
    prompt: 'Rank these carbocations from <strong>MOST stable (1)</strong> to <strong>LEAST stable (4)</strong>.',
    category: 'Stability',
    tag: 'NCERT Core',
    citation: 'GOC_Theory.pdf · NCERT Class 11 Unit 14',
    items: [
      { id: 'c1', label: 'Ph<sub>3</sub>C<sup>+</sup> (triphenylmethyl)', note: '3 benzene rings +M/resonance (9+ structures)' },
      { id: 'c2', label: '(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> (tert-butyl)', note: '9 α-H hyperconjugation + 3 (+I) groups' },
      { id: 'c3', label: '(CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup> (isopropyl)', note: '6 α-H hyperconjugation + 2 (+I) groups' },
      { id: 'c4', label: 'CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> (ethyl)', note: '3 α-H hyperconjugation + 1 (+I) group' }
    ],
    explanation: 'Resonance (triphenylmethyl) strongly outweighs pure hyperconjugation, and alkyl carbocations follow 3° (9 α-H) > 2° (6 α-H) > 1° (3 α-H). Note: cyclopropylmethyl is exceptionally stable due to dancing resonance.'
  },
  {
    id: 'rank-carbanion',
    chapterId: 'u14',
    title: 'Carbanion Stability (Decreasing)',
    prompt: 'Rank these carbanions from <strong>MOST stable (1)</strong> to <strong>LEAST stable (4)</strong>.',
    category: 'Stability',
    tag: 'NCERT Core',
    citation: 'GOC_Theory.pdf · NCERT Class 11 Unit 14',
    items: [
      { id: 'a1', label: 'CH<sub>3</sub><sup>−</sup> (methyl)', note: 'Zero electron-donating alkyl groups' },
      { id: 'a2', label: 'CH<sub>3</sub>CH<sub>2</sub><sup>−</sup> (1°)', note: '1 (+I) group destabilises negative charge' },
      { id: 'a3', label: '(CH<sub>3</sub>)<sub>2</sub>CH<sup>−</sup> (2°)', note: '2 (+I) groups push e⁻ density onto C⁻' },
      { id: 'a4', label: '(CH<sub>3</sub>)<sub>3</sub>C<sup>−</sup> (3°)', note: '3 (+I) groups maximally destabilise C⁻' }
    ],
    explanation: 'Carbanions are electron-rich (8 e⁻), so +I alkyl groups destabilise them. Stability follows methyl > 1° > 2° > 3° — exact opposite of carbocations and free radicals.'
  },
  {
    id: 'rank-radical',
    chapterId: 'u14',
    title: 'Free Radical Stability (Decreasing)',
    prompt: 'Rank these carbon free radicals from <strong>MOST stable (1)</strong> to <strong>LEAST stable (4)</strong>.',
    category: 'Stability',
    tag: 'NCERT Core',
    citation: 'GOC_Theory.pdf · NCERT Class 11 Unit 14',
    items: [
      { id: 'r1', label: 'CH<sub>2</sub>=CH–CH<sub>2</sub><sup>•</sup> (allyl)', note: 'Stabilised by resonance (delocalised unpaired e⁻)' },
      { id: 'r2', label: '(CH<sub>3</sub>)<sub>3</sub>C<sup>•</sup> (3°)', note: '9 α-H hyperconjugation' },
      { id: 'r3', label: '(CH<sub>3</sub>)<sub>2</sub>CH<sup>•</sup> (2°)', note: '6 α-H hyperconjugation' },
      { id: 'r4', label: 'CH<sub>3</sub><sup>•</sup> (methyl)', note: '0 α-H — least stable' }
    ],
    explanation: 'Free radicals are electron-deficient (7 e⁻) like carbocations: resonance (allylic/benzylic) beats alkyl hyperconjugation, giving allyl > 3° > 2° > 1° > methyl.'
  },
  {
    id: 'rank-acid-phenols',
    chapterId: 'u17',
    title: 'Acidic Strength of Phenols & Ethanol (Decreasing)',
    prompt: 'Rank from <strong>MOST acidic (1, lowest pK<sub>a</sub>)</strong> to <strong>LEAST acidic (4, highest pK<sub>a</sub>)</strong>.',
    category: 'Acidity',
    tag: 'NCERT Core',
    citation: 'AlcoholEther_Theory.pdf · NCERT Class 12 Ch. 7',
    items: [
      { id: 'p1', label: 'p-Nitrophenol', note: '−M and −I strongly stabilise phenoxide (pK<sub>a</sub> ≈ 7.1)' },
      { id: 'p2', label: 'm-Nitrophenol', note: 'Only −I acts (no −M from meta, pK<sub>a</sub> ≈ 8.4)' },
      { id: 'p3', label: 'Phenol', note: 'Resonance-stabilised phenoxide (pK<sub>a</sub> ≈ 10.0)' },
      { id: 'p4', label: 'Ethanol (C<sub>2</sub>H<sub>5</sub>OH)', note: 'No resonance; +I destabilises alkoxide (pK<sub>a</sub> ≈ 15.9)' }
    ],
    explanation: 'At para position, −NO₂ stabilises the phenoxide anion by BOTH −M and −I effects. At meta, only −I works. Note: o-nitrophenol (pKₐ ≈ 7.2) is slightly less acidic than p-nitrophenol due to intramolecular H-bonding!'
  },
  {
    id: 'rank-acid-carboxylic',
    chapterId: 'u17',
    title: 'Acidic Strength of Haloacetic Acids (Decreasing)',
    prompt: 'Rank from <strong>STRONGEST acid (1)</strong> to <strong>WEAKEST acid (4)</strong>.',
    category: 'Acidity',
    tag: 'NCERT Core',
    citation: 'AldehydeKetoneAcid_Theory.pdf · NCERT Class 12 Ch. 8',
    items: [
      { id: 'ac1', label: 'CCl<sub>3</sub>COOH', note: 'Three −I chlorine atoms (pK<sub>a</sub> ≈ 0.7)' },
      { id: 'ac2', label: 'F–CH<sub>2</sub>COOH', note: 'Strongest single −I (−F, pK<sub>a</sub> ≈ 2.6)' },
      { id: 'ac3', label: 'Cl–CH<sub>2</sub>COOH', note: 'Moderate −I (−Cl, pK<sub>a</sub> ≈ 2.9)' },
      { id: 'ac4', label: 'CH<sub>3</sub>COOH', note: '+I methyl weakens acidity (pK<sub>a</sub> ≈ 4.76)' }
    ],
    explanation: 'Higher number and electronegativity of −I groups pulls electron density away from –COO⁻ and stabilises the conjugate base. Also note HCOOH (pKₐ 3.75) > CH₃COOH (4.76) > C₆H₅COOH (4.19).'
  },
  {
    id: 'rank-amine-basic-gas',
    chapterId: 'u18',
    title: 'Basicity of Methylamines — GAS Phase (Decreasing)',
    prompt: 'In the <strong>GAS phase</strong>, rank from <strong>MOST basic (1)</strong> to <strong>LEAST basic (4)</strong>.',
    category: 'Basicity',
    tag: 'NCERT Core',
    citation: 'Amines_Theory.pdf · Guardrail #20',
    items: [
      { id: 'bg1', label: '(CH<sub>3</sub>)<sub>3</sub>N (3°)', note: '3 (+I) groups; zero solvation barrier in gas phase' },
      { id: 'bg2', label: '(CH<sub>3</sub>)<sub>2</sub>NH (2°)', note: '2 (+I) groups' },
      { id: 'bg3', label: 'CH<sub>3</sub>NH<sub>2</sub> (1°)', note: '1 (+I) group' },
      { id: 'bg4', label: 'NH<sub>3</sub>', note: 'Reference base (no +I group)' }
    ],
    explanation: 'GAS PHASE TRAP (Guardrail #20): No water molecules → no hydration/solvation effect. Only +I effect operates, so 3° > 2° > 1° > NH₃.'
  },
  {
    id: 'rank-amine-basic-aq-me',
    chapterId: 'u18',
    title: 'Basicity of Methylamines — AQUEOUS Phase (Decreasing)',
    prompt: 'In <strong>AQUEOUS solution</strong>, rank methylamines from <strong>MOST basic (1)</strong> to <strong>LEAST basic (4)</strong>.',
    category: 'Basicity',
    tag: 'NCERT Core',
    citation: 'Amines_Theory.pdf · Guardrail #20',
    items: [
      { id: 'bm1', label: '(CH<sub>3</sub>)<sub>2</sub>NH (2°)', note: 'Best balance of +I, H-bond hydration & low steric hindrance' },
      { id: 'bm2', label: 'CH<sub>3</sub>NH<sub>2</sub> (1°)', note: 'Strong hydration (3 H-bonds) beats small +I of 3°' },
      { id: 'bm3', label: '(CH<sub>3</sub>)<sub>3</sub>N (3°)', note: 'Only 1 H-bond + steric crowding around N' },
      { id: 'bm4', label: 'NH<sub>3</sub>', note: 'Weakest in aliphatic series' }
    ],
    explanation: 'Aqueous Methyl order = 2° > 1° > 3° > NH₃ ("213" mnemonic). Contrast with Aqueous Ethyl order = 2° > 3° > 1° > NH₃ ("231" mnemonic) because bulky ethyl +I beats lost hydration.'
  },
  {
    id: 'rank-amine-basic-aq-et',
    chapterId: 'u18',
    title: 'Basicity of Ethylamines — AQUEOUS Phase (Decreasing)',
    prompt: 'In <strong>AQUEOUS solution</strong>, rank ethylamines from <strong>MOST basic (1)</strong> to <strong>LEAST basic (4)</strong>.',
    category: 'Basicity',
    tag: 'NCERT Core',
    citation: 'Amines_Theory.pdf · Guardrail #20',
    items: [
      { id: 'be1', label: '(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>NH (2°)', note: 'Optimal +I + hydration synergy (pK<sub>b</sub> ≈ 3.0)' },
      { id: 'be2', label: '(C<sub>2</sub>H<sub>5</sub>)<sub>3</sub>N (3°)', note: 'Three ethyl +I pushes outweigh hydration loss (pK<sub>b</sub> ≈ 3.25)' },
      { id: 'be3', label: 'C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub> (1°)', note: 'Lower +I (pK<sub>b</sub> ≈ 3.29)' },
      { id: 'be4', label: 'NH<sub>3</sub>', note: 'Lowest basicity (pK<sub>b</sub> ≈ 4.75)' }
    ],
    explanation: 'Aqueous Ethyl = 2° > 3° > 1° > NH₃ ("231"). Notice how close 3° (3.25) and 1° (3.29) are — a favourite NEET Statement I/II trap!'
  },
  {
    id: 'rank-sn2-rate',
    chapterId: 'u16',
    title: 'S<sub>N</sub>2 Reactivity of Alkyl Halides (Decreasing)',
    prompt: 'Rank these alkyl bromides by <strong>S<sub>N</sub>2 rate (FASTEST = 1)</strong>.',
    category: 'Kinetics',
    tag: 'NCERT Core',
    citation: 'Halogen_Theory.pdf · NCERT Class 12 Ch. 6',
    items: [
      { id: 'sn1', label: 'CH<sub>3</sub>Br (methyl)', note: 'Least steric hindrance for backside attack' },
      { id: 'sn2', label: 'CH<sub>3</sub>CH<sub>2</sub>Br (1°)', note: '1 β-methyl gives slight hindrance' },
      { id: 'sn3', label: '(CH<sub>3</sub>)<sub>2</sub>CHBr (2°)', note: '2 β-methyls strongly slow backside approach' },
      { id: 'sn4', label: '(CH<sub>3</sub>)<sub>3</sub>CBr (3°)', note: 'Blocked by 3 methyl groups (virtually zero S<sub>N</sub>2)' }
    ],
    explanation: 'S<sub>N</sub>2 proceeds in one concerted step with backside attack (Walden inversion), so steric crowding governs rate: Methyl > 1° > 2° > 3°.'
  },
  {
    id: 'rank-sn1-rate',
    chapterId: 'u16',
    title: 'S<sub>N</sub>1 Reactivity of Halides (Decreasing)',
    prompt: 'Rank by <strong>S<sub>N</sub>1 solvolysis rate (FASTEST = 1)</strong>.',
    category: 'Kinetics',
    tag: 'NCERT Core',
    citation: 'Halogen_Theory.pdf · NCERT Class 12 Ch. 6',
    items: [
      { id: 's1a', label: 'PhCH(CH<sub>3</sub>)Br (2° benzylic)', note: 'Resonance + hyperconjugation carbocation' },
      { id: 's1b', label: '(CH<sub>3</sub>)<sub>3</sub>CBr (3°)', note: 'Stable 3° carbocation (9 α-H)' },
      { id: 's1c', label: '(CH<sub>3</sub>)<sub>2</sub>CHBr (2°)', note: 'Moderately stable 2° carbocation' },
      { id: 's1d', label: 'C<sub>6</sub>H<sub>5</sub>Br (aryl halide)', note: 'Partial double-bond C–Br + unstable phenyl cation' }
    ],
    explanation: 'S<sub>N</sub>1 rate is controlled by carbocation stability in the slow RDS. Aryl and vinyl halides do NOT undergo S<sub>N</sub>1 or S<sub>N</sub>2 under normal conditions.'
  },
  {
    id: 'rank-alkene-stability',
    chapterId: 'u15',
    title: 'Alkene Stability (Saytzeff / Zaitsev Rule)',
    prompt: 'Rank these alkenes from <strong>MOST stable (1)</strong> to <strong>LEAST stable (4)</strong>.',
    category: 'Stability',
    tag: 'NCERT Core',
    citation: 'Hydrocarbon_Theory.pdf · NCERT Class 11 Unit 15',
    items: [
      { id: 'al1', label: '(CH<sub>3</sub>)<sub>2</sub>C=C(CH<sub>3</sub>)<sub>2</sub>', note: '12 α-H (tetrasubstituted)' },
      { id: 'al2', label: '(CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>', note: '9 α-H (trisubstituted)' },
      { id: 'al3', label: 'trans-CH<sub>3</sub>CH=CHCH<sub>3</sub>', note: '6 α-H, lower steric repulsion than cis' },
      { id: 'al4', label: 'CH<sub>3</sub>CH<sub>2</sub>CH=CH<sub>2</sub>', note: '2 α-H (terminal monosubstituted)' }
    ],
    explanation: 'More α-H atoms = more hyperconjugation structures = lower heat of hydrogenation = greater thermodynamic stability. Also trans > cis due to lower van der Waals clash.'
  },
  {
    id: 'rank-bp-isomers',
    chapterId: 'u17',
    title: 'Boiling Point of C<sub>4</sub>/C<sub>2</sub> Functional Groups (Decreasing)',
    prompt: 'For comparable molar mass (~46–60 g/mol), rank from <strong>HIGHEST boiling point (1)</strong> to <strong>LOWEST (4)</strong>.',
    category: 'Physical Properties',
    tag: 'NCERT Core',
    citation: 'NCERT Class 12 Ch. 7–8',
    items: [
      { id: 'bp1', label: 'CH<sub>3</sub>COOH (carboxylic acid)', note: 'Strong cyclic H-bonded dimers (bp 391 K)' },
      { id: 'bp2', label: 'CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH (1° alcohol)', note: 'Intermolecular H-bonding (bp 370 K)' },
      { id: 'bp3', label: 'CH<sub>3</sub>COCH<sub>3</sub> (ketone)', note: 'Dipole–dipole only, no H-bond donor (bp 329 K)' },
      { id: 'bp4', label: 'C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub> (ether)', note: 'Weak polarity, no H-bonding (bp 308 K)' }
    ],
    explanation: 'Intermolecular force strength: Acid dimer H-bonds > Alcohol H-bonds > Aldehyde/Ketone dipole–dipole > Ether > Alkane (London dispersion only).'
  }
];

export const PHYSICAL_TREND_MODELS = {
  boilingPoint: {
    title: 'Boiling Point (K) vs Chain Length, Branching & Substituent',
    unit: 'K',
    seriesNote: 'Each –CH₂– adds ~20–30 K; branching reduces surface area & van der Waals forces; H-bonding causes massive jumps.'
  },
  nitrophenol: [
    { name: 'o-Nitrophenol', bp: 489, mp: 318, pKa: 7.23, sol: 0.2, note: 'Intramolecular H-bond → steam volatile, low water solubility & low mp/bp' },
    { name: 'm-Nitrophenol', bp: 563, mp: 370, pKa: 8.36, sol: 1.35, note: 'Intermolecular H-bond; only −I effect' },
    { name: 'p-Nitrophenol', bp: 552, mp: 387, pKa: 7.15, sol: 1.6, note: 'Intermolecular H-bond + crystal packing → highest mp & water solubility' }
  ],
  substituentPka: {
    '-NO2': { phenolPka: 7.15, benzoicPka: 3.43, dipoleD: 4.22, label: 'Strong −M / −I (electron withdrawing)' },
    '-CH3': { phenolPka: 10.26, benzoicPka: 4.37, dipoleD: 0.36, label: 'Weak +I / +H (electron donating)' },
    '-OCH3': { phenolPka: 10.21, benzoicPka: 4.47, dipoleD: 1.38, label: 'Strong +M (beats weak −I at para)' },
    '-H': { phenolPka: 9.95, benzoicPka: 4.20, dipoleD: 0.0, label: 'Unsubstituted reference' }
  },
  aminePkb: {
    gas: [
      { label: 'NH₃', value: 100, display: 'Weakest' },
      { label: 'CH₃NH₂ (1°)', value: 78, display: 'Moderate' },
      { label: '(CH₃)₂NH (2°)', value: 55, display: 'Strong' },
      { label: '(CH₃)₃N (3°)', value: 32, display: 'Strongest' }
    ],
    aqMethyl: [
      { label: '(CH₃)₂NH (2°)', value: 3.27, display: 'pK_b 3.27' },
      { label: 'CH₃NH₂ (1°)', value: 3.38, display: 'pK_b 3.38' },
      { label: '(CH₃)₃N (3°)', value: 4.22, display: 'pK_b 4.22' },
      { label: 'NH₃', value: 4.75, display: 'pK_b 4.75' }
    ],
    aqEthyl: [
      { label: '(C₂H₅)₂NH (2°)', value: 3.00, display: 'pK_b 3.00' },
      { label: '(C₂H₅)₃N (3°)', value: 3.25, display: 'pK_b 3.25' },
      { label: 'C₂H₅NH₂ (1°)', value: 3.29, display: 'pK_b 3.29' },
      { label: 'NH₃', value: 4.75, display: 'pK_b 4.75' }
    ]
  }
};
