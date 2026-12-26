/* =====================================================================
   data/twin_reactions.js
   1. Confused "Twin Names" Clash Duel pairs
   2. NCERT Word-Swap Trap Trainer lines (flip 1 critical word!)
   3. UP Board 5-Mark Examiner Rubric subjective prompts
   ===================================================================== */

export const TWIN_REACTIONS = [
  {
    id: 'twin-carbonyl-red',
    title: 'Clemmensen vs Wolff-Kishner vs Red P + HI',
    chapterId: 'u17',
    citation: 'AllReactions.pdf #15–17 · NCERT Ch. 8',
    members: [
      {
        name: 'Clemmensen Reduction',
        reagent: 'Zn–Hg / conc. HCl',
        medium: 'Strongly Acidic',
        target: '>C=O → >CH₂ (alkane)',
        watchOut: 'AVOID if molecule has acid-sensitive groups like –OH (dehydrates), C=C (HCl adds), or acetals!',
        hinglish: 'Clemmensen = Acidic ("C-A": Cl hai to Acidic).'
      },
      {
        name: 'Wolff-Kishner Reduction',
        reagent: 'NH₂NH₂, then KOH / ethylene glycol, Δ',
        medium: 'Strongly Basic',
        target: '>C=O → >CH₂ (alkane)',
        watchOut: 'AVOID if molecule has base-sensitive groups (esters hydrolyse, halides do E2 elimination).',
        hinglish: 'Wolff-Kishner = Basic (KOH base hai, acid-sensitive groups safe!).'
      },
      {
        name: 'Red P + HI (Vigorous)',
        reagent: 'Red P + HI, 423 K',
        medium: 'Strong Reducing',
        target: '–CHO, >C=O, –COOH, –OH → Alkane',
        watchOut: 'Over-reduces almost ALL O-groups (used on glucose → n-hexane!).',
        hinglish: 'Red P + HI = "Bhasma" reducer — sabko alkane bana deta hai!'
      }
    ],
    duelQ: {
      stem: 'Convert 4-hydroxyacetophenone (HO–C₆H₄–COCH₃) to 4-ethylphenol WITHOUT touching the –OH or ring, OR convert a β-hydroxyketone to the corresponding alcohol-preserved alkane. Which reagent MUST you choose over Clemmensen?',
      options: ['NH₂NH₂ / KOH, ethylene glycol, Δ (Wolff-Kishner)', 'Zn–Hg / conc. HCl (Clemmensen)', 'Red P + HI, 423 K', 'NaBH₄ / MeOH'],
      answer: 0,
      why: 'Clemmensen uses conc. HCl which dehydrates/protonates acid-sensitive –OH groups (β-hydroxyketone → alkene). Wolff-Kishner is basic and keeps aliphatic –OH safe; NaBH₄ only reduces to 2° alcohol, not CH₂.'
    }
  },
  {
    id: 'twin-diazonium',
    title: 'Sandmeyer vs Gattermann vs Balz-Schiemann',
    chapterId: 'u18',
    citation: 'Amines_Theory.pdf · NCERT Ch. 9',
    members: [
      {
        name: 'Sandmeyer Reaction',
        reagent: 'Cu₂Cl₂/HCl or Cu₂Br₂/HBr or CuCN/KCN',
        medium: 'Cu(I) Salt',
        target: 'ArN₂⁺Cl⁻ → ArCl / ArBr / ArCN',
        watchOut: 'Better yield than Gattermann; does NOT make ArF or ArI (KI needs no Cu!).',
        hinglish: 'Sandmeyer uses Cu(I) SALT (CuCl, CuBr, CuCN).'
      },
      {
        name: 'Gattermann Reaction',
        reagent: 'Cu powder + HCl or HBr',
        medium: 'Metallic Cu(0)',
        target: 'ArN₂⁺Cl⁻ → ArCl / ArBr',
        watchOut: 'Lower yield than Sandmeyer; do not confuse with Gattermann-Koch (CO + HCl / AlCl₃ → PhCHO).',
        hinglish: 'Gattermann = Cu powder ("G-P": Garam Powder)!'
      },
      {
        name: 'Balz-Schiemann Reaction',
        reagent: 'HBF₄, then Δ',
        medium: 'Thermal Decomposition',
        target: 'ArN₂⁺Cl⁻ → ArN₂⁺BF₄⁻ → Ar–F + BF₃ + N₂',
        watchOut: 'Only clean route to fluorobenzene from aniline; intermediate salt is isolable.',
        hinglish: 'Balz-Schiemann = Fluorine specialist (HBF₄ → heat → Ph–F).'
      }
    ],
    duelQ: {
      stem: 'Which reagent converts benzenediazonium chloride cleanly into fluorobenzene (C₆H₅F)?',
      options: ['HBF₄ followed by heating (Balz-Schiemann)', 'Cu₂F₂ / HF (Sandmeyer)', 'Cu powder / HF (Gattermann)', 'KF / acetone (Finkelstein)'],
      answer: 0,
      why: 'Sandmeyer and Gattermann fail for fluorine; Balz-Schiemann precipitates ArN₂⁺BF₄⁻ which decomposes smoothly on heating to Ar–F + BF₃ + N₂.'
    }
  },
  {
    id: 'twin-phenol-kolbe',
    title: 'Kolbe-Schmidt vs Reimer-Tiemann vs Kolbe Electrolysis',
    chapterId: 'u17',
    citation: 'AllReactions.pdf #10–13 · NCERT Ch. 7 & Class 11 Ch. 9',
    members: [
      {
        name: 'Kolbe-Schmidt Reaction',
        reagent: 'NaOH + CO₂ (400 K, 4–7 atm), then H⁺',
        medium: 'Basic → Acidify',
        target: 'Phenol → Salicylic acid (2-hydroxybenzoic acid)',
        watchOut: 'With KOH (AllReactions #13), para fraction dominates; NCERT default uses NaOH → ortho major.',
        hinglish: 'Kolbe-Schmidt = CO₂ jodo → Salicylic ACID.'
      },
      {
        name: 'Reimer-Tiemann Reaction',
        reagent: 'CHCl₃ + aq. NaOH (340 K), then H⁺',
        medium: 'Strongly Basic',
        target: 'Phenol → Salicylaldehyde (ortho major)',
        watchOut: 'Electrophile is NEUTRAL dichlorocarbene (:CCl₂)! CCl₄ + KOH gives salicylic acid (RT carboxylation).',
        hinglish: 'RTR = CHCl₃ → :CCl₂ carbene → SalicylALDEHYDE.'
      },
      {
        name: 'Kolbe Electrolysis',
        reagent: 'Aq. RCOONa + Electric Current',
        medium: 'Electrochemical (Anode)',
        target: '2 RCOONa → R–R + 2 CO₂ (at anode)',
        watchOut: 'Gives EVEN-carbon alkanes symmetrically; methane CANNOT be prepared by Kolbe electrolysis.',
        hinglish: 'Kolbe Electrolysis = Bijli se radical coupling (R–R at anode, H₂ at cathode).'
      }
    ],
    duelQ: {
      stem: 'What is the attacking electrophile in the Reimer-Tiemann reaction of phenol with CHCl₃ and aq. NaOH?',
      options: ['Neutral dichlorocarbene (:CCl₂)', 'Trichloromethyl cation (⁺CCl₃)', 'Formyl cation (⁺CHO)', 'Chloronium ion (Cl⁺)'],
      answer: 0,
      why: 'OH⁻ abstracts H⁺ from CHCl₃ to form ⁻CCl₃, which loses Cl⁻ to generate neutral electron-deficient dichlorocarbene (:CCl₂).'
    }
  },
  {
    id: 'twin-halide-swap',
    title: 'Finkelstein vs Swarts Reaction',
    chapterId: 'u16',
    citation: 'AllReactions.pdf #48–49 · NCERT Ch. 6',
    members: [
      {
        name: 'Finkelstein Reaction',
        reagent: 'NaI / dry acetone',
        medium: 'Polar Aprotic (SN2)',
        target: 'R–Cl / R–Br → R–I',
        watchOut: 'Driven forward by Le Chatelier: NaCl/NaBr precipitates in dry acetone while NaI stays soluble.',
        hinglish: 'Finkelstein = Iodide swap (NaI in dry acetone).'
      },
      {
        name: 'Swarts Reaction',
        reagent: 'AgF / Hg₂F₂ / CoF₂ / SbF₃',
        medium: 'Metallic Fluoride',
        target: 'R–Cl / R–Br → R–F',
        watchOut: 'Direct fluorination is explosive; Swarts safely gives alkyl fluorides (note NCERT formula Hg₂F₂).',
        hinglish: 'Swarts = Silver/Mercurous Fluoride → R–F.'
      }
    ],
    duelQ: {
      stem: 'Why does the Finkelstein reaction (R–Cl + NaI → R–I + NaCl) go to completion in dry acetone?',
      options: ['NaCl precipitates out of dry acetone, shifting equilibrium right', 'Acetone protonates Cl⁻ to HCl gas', 'I⁻ is a weaker nucleophile than Cl⁻ in acetone', 'It proceeds via a tertiary carbocation'],
      answer: 0,
      why: 'NaI is soluble in dry acetone whereas NaCl and NaBr are insoluble and precipitate out, driving SN2 forward via Le Chatelier’s principle.'
    }
  },
  {
    id: 'twin-toluene-cho',
    title: 'Etard vs Gattermann-Koch vs CrO₃ / Ac₂O',
    chapterId: 'u17',
    citation: 'AldehydeKetoneAcid_Theory.pdf · NCERT Ch. 8',
    members: [
      {
        name: 'Etard Reaction',
        reagent: 'CrO₂Cl₂ / CS₂, then H₃O⁺',
        medium: 'Mild Oxidation',
        target: 'Toluene → Benzaldehyde',
        watchOut: 'Forms brown chromium complex intermediate preventing over-oxidation to benzoic acid.',
        hinglish: 'Etard = Chromyl Chloride (CrO₂Cl₂) stops at CHO.'
      },
      {
        name: 'Gattermann-Koch Reaction',
        reagent: 'CO + HCl / anhyd. AlCl₃ + CuCl',
        medium: 'Formylation (EAS)',
        target: 'Benzene → Benzaldehyde',
        watchOut: 'Starts from BENZENE (not toluene!). Fails for phenols/anilines due to AlCl₃ complexation.',
        hinglish: 'G-Koch = CO + HCl directly puts –CHO on Benzene.'
      },
      {
        name: 'CrO₃ + Acetic Anhydride',
        reagent: 'CrO₃ / (CH₃CO)₂O (273–283 K), then H₃O⁺',
        medium: 'Trapped Gem-Diacetate',
        target: 'Toluene → Benzylidene diacetate → PhCHO',
        watchOut: 'Plain CrO₃ or KMnO₄/KOH gives BENZOIC ACID, not benzaldehyde!',
        hinglish: 'Ac₂O "caps" the aldehyde as diacetate so CrO₃ cannot over-oxidise!'
      }
    ],
    duelQ: {
      stem: 'Which transformation starts directly from BENZENE (not toluene) to yield benzaldehyde?',
      options: ['CO + HCl / anhyd. AlCl₃, CuCl (Gattermann-Koch)', 'CrO₂Cl₂ / CS₂ then H₃O⁺ (Etard)', 'CrO₃ / (CH₃CO)₂O then H₃O⁺', 'Cl₂ / hν (2 eq.) then H₂O, 373 K'],
      answer: 0,
      why: 'Gattermann-Koch introduces –CHO directly onto benzene. The other three all start from toluene (methyl side chain).'
    }
  },
  {
    id: 'twin-amine-prep',
    title: 'Hofmann Bromamide vs Gabriel Phthalimide',
    chapterId: 'u18',
    citation: 'Amines_Theory.pdf · Guardrail #21',
    members: [
      {
        name: 'Hofmann Bromamide Degradation',
        reagent: 'Br₂ + aq./alc. NaOH (or 4 KOH)',
        medium: 'Basic Rearrangement',
        target: 'R–CONH₂ → R–NH₂ (1 carbon LESS)',
        watchOut: 'Works for BOTH aliphatic AND aromatic 1° amides (benzamide → aniline!). Stereochemistry at migrating chiral C is RETENTION.',
        hinglish: 'Hofmann = –CO– gayab, works for PhCONH₂ too!'
      },
      {
        name: 'Gabriel Phthalimide Synthesis',
        reagent: '1. KOH  2. R–X (1°/Me)  3. aq. NaOH or NH₂NH₂',
        medium: 'SN2 on Phthalimide Anion',
        target: 'Pure aliphatic 1° amine (R–NH₂)',
        watchOut: 'BLOCKS aromatic amines (aniline) because aryl halides do NOT undergo SN2!',
        hinglish: 'Gabriel = ONLY pure aliphatic 1° amine (Aniline BLOCKED).'
      }
    ],
    duelQ: {
      stem: 'Which reaction can convert benzamide to aniline (C₆H₅NH₂)?',
      options: ['Hofmann bromamide (Br₂ + NaOH)', 'Gabriel phthalimide synthesis', 'Finkelstein reaction', 'Carbylamine reaction'],
      answer: 0,
      why: 'Hofmann bromamide works smoothly on aromatic amides (C₆H₅CONH₂ → C₆H₅NH₂ + K₂CO₃). Gabriel phthalimide cannot prepare aniline because Ar–X resists SN2.'
    }
  }
];

/* NCERT Word-Swap Trap Trainer:
   Each item has the TRUE NCERT line, a corrupted SWAP line (1 flipped word),
   and a cloze prompt for active recall. */
export const WORD_SWAP_TRAPS = [
  {
    id: 'ws-01', chapterId: 'u16', source: 'NCERT Class 12 Ch. 6 · Guardrail #5',
    statement: 'In electrophilic substitution reactions, halogens attached to a benzene ring are <strong>meta-directing</strong> and strongly deactivating.',
    isTrue: false,
    wrongWord: 'meta-directing',
    rightWord: 'ortho, para-directing',
    cloze: 'Halogens on benzene are ____-directing (+M) yet deactivating (−I controls reactivity).',
    clozeAns: 'ortho, para',
    explanation: 'Classic paradox: +M (resonance donation) controls orientation → o,p-directing, while strong −I withdraws electron density → deactivating.'
  },
  {
    id: 'ws-02', chapterId: 'u16', source: 'NCERT Class 12 Ch. 6 · Guardrail #4',
    statement: 'Reaction of a chiral 2° alcohol with SOCl₂ alone gives predominantly <strong>inversion</strong> of configuration via S<sub>N</sub>i.',
    isTrue: false,
    wrongWord: 'inversion',
    rightWord: 'retention',
    cloze: 'Chiral 2° alcohol + SOCl₂ alone gives ____ (SNi), whereas SOCl₂ + pyridine gives ____ (SN2).',
    clozeAns: 'retention, inversion',
    explanation: 'SOCl₂ alone follows internal nucleophilic substitution (SNi) with retention. Adding pyridine captures HCl and supplies free Cl⁻ for backside SN2 inversion.'
  },
  {
    id: 'ws-03', chapterId: 'u15', source: 'NCERT Class 11 Unit 15 · Guardrail #1',
    statement: 'Peroxide (Kharasch) effect produces anti-Markovnikov product with HBr, <strong>as well as HCl and HI</strong>.',
    isTrue: false,
    wrongWord: 'as well as HCl and HI',
    rightWord: 'ONLY with HBr (NOT HCl or HI)',
    cloze: 'Anti-Markovnikov peroxide addition occurs exclusively with ____.',
    clozeAns: 'HBr',
    explanation: 'For HCl, H–Cl bond cleavage is endothermic; for HI, addition of I• to alkene is endothermic. Both propagation steps are exothermic ONLY for HBr.'
  },
  {
    id: 'ws-04', chapterId: 'u17', source: 'NCERT Class 12 Ch. 7 · Guardrail #11',
    statement: 'o-Nitrophenol is <strong>less</strong> steam volatile than p-nitrophenol because of intramolecular hydrogen bonding.',
    isTrue: false,
    wrongWord: 'less',
    rightWord: 'more',
    cloze: 'o-Nitrophenol is ____ steam volatile due to ____ H-bonding.',
    clozeAns: 'more, intramolecular',
    explanation: 'Intramolecular H-bonding in o-nitrophenol prevents association between molecules, lowering boiling point and making it MORE steam volatile.'
  },
  {
    id: 'ws-05', chapterId: 'u17', source: 'NCERT Class 12 Ch. 7 · Guardrail #10',
    statement: 'Treatment of phenol with bromine water (Br₂/H₂O) yields <strong>p-bromophenol as a single major product</strong>.',
    isTrue: false,
    wrongWord: 'p-bromophenol as a single major product',
    rightWord: '2,4,6-tribromophenol (white precipitate)',
    cloze: 'Phenol + Br₂/H₂O → ____; Phenol + Br₂/CS₂ (273 K) → ____.',
    clozeAns: '2,4,6-tribromophenol, mono o-/p-bromophenol',
    explanation: 'In polar water, phenol ionises to the strongly activating phenoxide ion, causing rapid trisubstitution. Non-polar CS₂/CCl₄ restricts it to monobromination.'
  },
  {
    id: 'ws-06', chapterId: 'u17', source: 'NCERT Class 12 Ch. 8 · Guardrail #14',
    statement: 'Benzaldehyde gives a <strong>positive</strong> Fehling’s test (brick-red Cu₂O precipitate) on warming.',
    isTrue: false,
    wrongWord: 'positive',
    rightWord: 'negative',
    cloze: 'Aromatic aldehydes like benzaldehyde give ____ Tollens’ test and ____ Fehling’s test.',
    clozeAns: 'positive, negative',
    explanation: 'Fehling’s solution is a milder oxidising agent than Tollens’ and fails to oxidise aromatic aldehydes (no brick-red Cu₂O ppt).'
  },
  {
    id: 'ws-07', chapterId: 'u17', source: 'NCERT Class 12 Ch. 8 · Guardrail #16',
    statement: 'NaBH₄ reduces aldehydes, ketones, <strong>and carboxylic acids</strong> smoothly to alcohols.',
    isTrue: false,
    wrongWord: 'and carboxylic acids',
    rightWord: 'but leaves carboxylic acids & amides unreacted',
    cloze: 'Only ____ reduces carboxylic acids and amides to alcohols/amines; ____ leaves them intact.',
    clozeAns: 'LiAlH₄, NaBH₄',
    explanation: 'NaBH₄ is chemoselective for aldehydes, ketones, and acid chlorides — it does NOT reduce –COOH, esters (usually), or –CONH₂.'
  },
  {
    id: 'ws-08', chapterId: 'u18', source: 'NCERT Class 12 Ch. 9 · Guardrail #18',
    statement: 'Direct nitration of aniline with conc. HNO₃/H₂SO₄ at 288 K produces <strong>only ortho and para nitroanilines (no meta)</strong>.',
    isTrue: false,
    wrongWord: 'only ortho and para nitroanilines (no meta)',
    rightWord: '51% para, 47% meta, 2% ortho',
    cloze: 'Direct nitration of aniline gives ____% meta due to formation of the meta-directing ____ ion.',
    clozeAns: '47, anilinium',
    explanation: 'In strong acid, aniline is protonated to anilinium ion (–NH₃⁺), which is strongly meta-directing and deactivating — yielding 47% m-nitroaniline!'
  },
  {
    id: 'ws-09', chapterId: 'u19', source: 'NCERT Class 12 Ch. 10 · Guardrail #25',
    statement: 'Fructose is a <strong>non-reducing</strong> sugar because it contains a ketone group instead of an aldehyde.',
    isTrue: false,
    wrongWord: 'non-reducing',
    rightWord: 'reducing',
    cloze: '____ is a reducing ketohexose, whereas ____ is a non-reducing disaccharide.',
    clozeAns: 'Fructose, Sucrose',
    explanation: 'In alkaline Tollens’/Fehling’s medium, fructose undergoes Lobry de Bruyn–Alberda van Ekenstein enolisation to glucose/mannose, so it IS reducing!'
  },
  {
    id: 'ws-10', chapterId: 'u19', source: 'NCERT Class 12 Ch. 10 · Guardrail #25',
    statement: 'Glucose pentaacetate reacts rapidly with hydroxylamine (NH₂OH) to form an oxime.',
    isTrue: false,
    wrongWord: 'reacts rapidly',
    rightWord: 'does NOT react',
    cloze: 'Glucose pentaacetate fails to react with NH₂OH, proving the absence of a free ____ group.',
    clozeAns: '–CHO',
    explanation: 'Acetylation locks the cyclic hemiacetal so ring-opening cannot regenerate the free aldehyde group.'
  },
  {
    id: 'ws-11', chapterId: 'u17', source: 'NCERT Class 12 Ch. 7 · Guardrail #7',
    statement: 'Williamson synthesis of tert-butyl methyl ether works best by reacting <strong>tert-butyl bromide with sodium methoxide</strong>.',
    isTrue: false,
    wrongWord: 'tert-butyl bromide with sodium methoxide',
    rightWord: 'sodium tert-butoxide with methyl bromide',
    cloze: 'To make (CH₃)₃C–O–CH₃ by Williamson synthesis, the halide MUST be ____.',
    clozeAns: 'CH₃Br (methyl halide)',
    explanation: '3° alkyl halides undergo E2 elimination (forming 2-methylpropene) with strong alkoxide bases. Always pair 3° alkoxide + 1°/methyl halide.'
  },
  {
    id: 'ws-12', chapterId: 'u17', source: 'NCERT Class 12 Ch. 7 · Guardrail #9',
    statement: 'Cleavage of anisole (C₆H₅OCH₃) with hot concentrated HI produces <strong>iodobenzene and methanol</strong>.',
    isTrue: false,
    wrongWord: 'iodobenzene and methanol',
    rightWord: 'phenol and methyl iodide (CH₃I)',
    cloze: 'Anisole + HI (Δ) → ____ + ____ (sp² C–O bond resists cleavage).',
    clozeAns: 'phenol, CH₃I',
    explanation: 'Resonance gives the C(sp²)–O bond partial double-bond character, so I⁻ always attacks the methyl carbon via SN2 → phenol + CH₃I.'
  },
  {
    id: 'ws-13', chapterId: 'u17', source: 'NCERT Class 12 Ch. 7 · Guardrail #6',
    statement: 'Passing tert-butyl alcohol vapours over heated Cu at 573 K gives a <strong>ketone</strong>.',
    isTrue: false,
    wrongWord: 'ketone',
    rightWord: 'alkene (2-methylpropene, dehydration)',
    cloze: 'Cu at 573 K: 1° alcohol → ____, 2° → ____, 3° → ____.',
    clozeAns: 'aldehyde, ketone, alkene',
    explanation: '3° alcohols lack an α-hydrogen, so dehydrogenation is impossible — they undergo dehydration to an alkene instead.'
  },
  {
    id: 'ws-14', chapterId: 'u20', source: 'POC_Theory.pdf · Guardrail #24',
    statement: 'When both nitrogen and sulphur are present in an organic compound, Lassaigne’s test with FeCl₃ normally gives a <strong>Prussian blue</strong> colour.',
    isTrue: false,
    wrongWord: 'Prussian blue',
    rightWord: 'blood-red colour due to [Fe(SCN)]²⁺',
    cloze: 'Lassaigne N + S together produces ____ ion, turning Fe³⁺ blood-red.',
    clozeAns: 'SCN⁻ (thiocyanate)',
    explanation: 'Unless fused with excess sodium (which breaks NaSCN into NaCN + Na₂S), N and S combine as NaSCN → blood-red [Fe(SCN)]²⁺.'
  },
  {
    id: 'ws-15', chapterId: 'u18', source: 'NCERT Class 12 Ch. 9 · Guardrail #19',
    statement: 'Aniline undergoes rapid para-alkylation in Friedel-Crafts reaction with CH₃Cl / anhyd. AlCl₃.',
    isTrue: false,
    wrongWord: 'undergoes rapid para-alkylation',
    rightWord: 'does NOT undergo Friedel-Crafts reaction',
    cloze: 'Aniline fails Friedel-Crafts because it forms a salt with the Lewis acid ____.',
    clozeAns: 'anhydrous AlCl₃',
    explanation: 'Basic aniline donates its lone pair to AlCl₃, forming a salt where N⁺ strongly deactivates the benzene ring.'
  },
  {
    id: 'ws-16', chapterId: 'u19', source: 'NCERT Class 12 Ch. 10',
    statement: 'Denaturation of a protein destroys its <strong>primary</strong> structure (peptide bonds break).',
    isTrue: false,
    wrongWord: 'primary',
    rightWord: 'secondary and tertiary (primary remains intact)',
    cloze: 'During protein denaturation, 2° & 3° structures unfold while ____ structure stays intact.',
    clozeAns: 'primary (1°)',
    explanation: 'Coagulation of egg white or curdling of milk breaks H-bonds/van der Waals/disulfide interactions, leaving the amino acid sequence (1°) untouched.'
  }
];

/* UP Board Class 12 "5-Mark Examiner Rubric" Subjective Prompts */
export const BOARD_RUBRICS = [
  {
    id: 'rub-reimer',
    chapterId: 'u17',
    title: 'Reimer-Tiemann & Kolbe Reaction of Phenol',
    question: 'Write balanced chemical equations for (a) Reimer-Tiemann reaction and (b) Kolbe-Schmidt reaction of phenol. Name the electrophile and explain why ortho product dominates.',
    marks: 5,
    checklist: [
      { pts: '1m', label: 'Balanced equation: Phenol + CHCl₃ + 3 aq. NaOH → Salicylaldehyde (after H⁺) + 3 NaCl + 2 H₂O' },
      { pts: '0.5m', label: 'Temperature/reagent conditions explicitly written (340 K; then H⁺ acidification; Kolbe: 400 K, 4–7 atm)' },
      { pts: '0.5m', label: 'IUPAC names: 2-hydroxybenzaldehyde & 2-hydroxybenzoic acid (salicylic acid)' },
      { pts: '1m', label: 'Mechanism step: generation of neutral dichlorocarbene (:CCl₂) + phenoxide attack' },
      { pts: '2m', label: 'Give Reason logic: intramolecular H-bonding stabilises ortho-salicylaldehyde; Na⁺ chelation stabilises ortho-salicylate' }
    ]
  },
  {
    id: 'rub-aniline-nitration',
    chapterId: 'u18',
    title: 'Direct Nitration of Aniline & Protection Strategy',
    question: 'Why does aniline give a substantial amount (47%) of m-nitroaniline on direct nitration? Show how pure p-nitroaniline is obtained in the laboratory.',
    marks: 5,
    checklist: [
      { pts: '1m', label: 'Balanced equation showing aniline → p (51%) + m (47%) + o (2%)' },
      { pts: '0.5m', label: 'Conditions: conc. HNO₃ + conc. H₂SO₄ at 288 K; Ac₂O / pyridine for protection' },
      { pts: '0.5m', label: 'IUPAC names: N-phenylethanamide (acetanilide), 4-nitroaniline' },
      { pts: '1m', label: '3-step protection sequence: Acetylation → Nitration → Acid/Base Hydrolysis' },
      { pts: '2m', label: 'Give Reason: Protonation forms meta-directing anilinium ion (–NH₃⁺); acetylation engages lone pair via amide resonance & cuts activating power' }
    ]
  },
  {
    id: 'rub-sn1-sn2',
    chapterId: 'u16',
    title: 'SN1 vs SN2 Mechanism & Stereochemistry',
    question: 'Differentiate between SN1 and SN2 mechanisms of haloalkanes with kinetics, rate order, stereochemistry, and one energy-profile diagram.',
    marks: 5,
    checklist: [
      { pts: '1m', label: 'Example balanced equations for hydrolysis of CH₃Br (SN2) & (CH₃)₃CBr (SN1)' },
      { pts: '0.5m', label: 'Solvent tags: Polar aprotic (DMSO/acetone) favours SN2; Polar protic (H₂O/EtOH) favours SN1' },
      { pts: '0.5m', label: 'Rate laws: Rate = k[RX][Nu⁻] (2nd order) vs Rate = k[RX] (1st order)' },
      { pts: '1m', label: 'Diagram: 1-peak TS curve (SN2) vs 2-peak carbocation intermediate curve (SN1)' },
      { pts: '2m', label: 'Stereochemistry & reactivity: Walden inversion vs racemisation; Methyl>1°>2°>3° vs 3°>2°>1°>Methyl' }
    ]
  },
  {
    id: 'rub-aldol-cannizzaro',
    chapterId: 'u17',
    title: 'Aldol Condensation vs Cannizzaro Reaction',
    question: 'Compare Aldol Condensation and Cannizzaro Reaction with balanced equations, α-H requirement, conditions, and distinguish between ethanal and methanal.',
    marks: 5,
    checklist: [
      { pts: '1m', label: 'Balanced Aldol (2 CH₃CHO → but-2-enal + H₂O) and Cannizzaro (2 HCHO → HCOONa + CH₃OH)' },
      { pts: '0.5m', label: 'Reagents: dil. NaOH + Δ (Aldol) vs conc. NaOH (50%, Cannizzaro)' },
      { pts: '0.5m', label: 'IUPAC names: 3-hydroxybutanal / but-2-enal; sodium methanoate & methanol' },
      { pts: '1m', label: 'Mechanism note: Enolate carbanion attack (Aldol) vs hydride (H⁻) transfer RDS (Cannizzaro)' },
      { pts: '2m', label: 'Distinction logic: α-H presence required for Aldol; zero α-H aldehyde required for Cannizzaro (disproportionation)' }
    ]
  },
  {
    id: 'rub-glucose',
    chapterId: 'u19',
    title: 'Structural Evidence for Open-Chain & Cyclic Glucose',
    question: 'Write chemical reactions proving the presence of (i) straight 6-C chain, (ii) carbonyl group, (iii) aldehyde group, (iv) five –OH groups, and explain why glucose pentaacetate ignores NH₂OH.',
    marks: 5,
    checklist: [
      { pts: '1m', label: 'HI, Δ → n-hexane (straight 6-C chain) + Br₂/H₂O → gluconic acid (–CHO)' },
      { pts: '0.5m', label: 'HNO₃ oxidation → saccharic acid (confirms 1° –OH group)' },
      { pts: '0.5m', label: 'NH₂OH → oxime; HCN → cyanohydrin; Ac₂O → glucose pentaacetate' },
      { pts: '1m', label: 'Cyclic pyranose Haworth structure note (α- and β-D-glucose anomers)' },
      { pts: '2m', label: 'Give Reason: Pentaacetate cannot open ring because C-1 hemiacetal –OH is acetylated, so no free –CHO reacts with NH₂OH' }
    ]
  }
];
