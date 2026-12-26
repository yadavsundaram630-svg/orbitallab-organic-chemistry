/* =====================================================================
   data/class12_data.js
   Unit 16: Haloalkanes & Haloarenes (VD Sir 323p + Halogen_Theory + NCERT Ch. 6)
   Unit 17: Alcohols, Phenols, Ethers, Aldehydes, Ketones & Carboxylic Acids
            (VD Sir 299p + 180p + 96p + AlcoholEther_Theory + AldehydeKetoneAcid_Theory)
   Unit 18: Amines & Diazonium Salts (VD Sir 113p + Amines_Theory + NCERT Ch. 9)
   Strict guardrails #3 through #22 enforced.
   ===================================================================== */

export const CLASS12_CARDS = [
  /* ---------- UNIT 16: HALOALKANES & HALOARENES ---------- */
  {
    id: 'u16-darzens', chapterId: 'u16', name: 'Darzens Process (SOCl₂ ± Pyridine)',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #57 · Halogen_Theory · Guardrail #4',
    substrate: 'Chiral 2° alcohol (R–OH)',
    reagent: 'SOCl₂ alone vs SOCl₂ + Pyridine',
    product: 'R–Cl + SO₂↑ + HCl↑ (purest alkyl chloride)',
    condition: 'SOCl₂ alone → RETENTION (SNi) | SOCl₂ + Pyridine → INVERSION (SN2)',
    type: 'Substitution',
    mechanism: 'Byproducts SO₂ and HCl are gases and escape automatically. Alone, intramolecular attack via chlorosulfite ion pair keeps configuration (retention). Pyridine traps HCl releasing free Cl⁻ for backside SN2 attack (inversion).',
    hint1: 'Check whether PYRIDINE is present in the reagent arrow.',
    hint2: 'Py = Pyridine = Backside inversion (SN2)!',
    trick: 'No Py → SNi Retention ("Keep it!"); + Py → SN2 Inversion ("Flip it!").',
    trap: 'GUARDRAIL #4: Never mark inversion when pyridine is absent!'
  },
  {
    id: 'u16-ambident', chapterId: 'u16', name: 'Ambident Nucleophiles (KCN/AgCN & KNO₂/AgNO₂)',
    syncTag: 'NCERT Core', citation: 'Halogen_Theory.pdf · Guardrail #3',
    substrate: 'Alkyl halide (R–X, 1°/2°)',
    reagent: 'KCN vs AgCN | KNO₂ vs AgNO₂',
    product: 'KCN → R–CN (nitrile) | AgCN → R–NC (isocyanide) | KNO₂ → R–ONO (alkyl nitrite) | AgNO₂ → R–NO₂ (nitroalkane)',
    condition: 'Ionic (K⁺ salts) vs Covalent (Ag salts)',
    type: 'Nucleophilic Substitution',
    mechanism: 'KCN is ionic: free CN⁻ attacks via C (stronger C–C bond → R–CN). AgCN is covalent: C is tied to Ag, so N lone pair attacks → R–NC. Similarly, KNO₂ attacks via O⁻ (R–ONO), while covalent AgNO₂ attacks via N lone pair (R–NO₂).',
    hint1: 'Compare ionic character of K-salts vs covalent Ag-salts.',
    hint2: 'Ag locks the negative site, forcing the lone pair on N to attack!',
    trick: 'K-salts = Ionic → C / O attack (CN, ONO). Ag-salts = Covalent → N attack (NC, NO₂).',
    trap: 'GUARDRAIL #3: AgCN gives isocyanide (R–NC), NOT nitrile (R–CN)!'
  },
  {
    id: 'u16-finkelstein', chapterId: 'u16', name: 'Finkelstein Reaction',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #49 · Halogen_Theory.pdf',
    substrate: 'R–Cl or R–Br (1° best)',
    reagent: 'NaI / dry acetone',
    product: 'R–I + NaCl↓ / NaBr↓',
    condition: 'SN2 halogen exchange; Le Chatelier driven',
    type: 'Halogen Exchange',
    mechanism: 'NaI dissolves in dry acetone while NaCl and NaBr precipitate out, pulling the SN2 equilibrium completely toward R–I.',
    hint1: 'Think about solubility of NaCl vs NaI in dry acetone.',
    hint2: 'It is a classic SN2 exchange reaction.',
    trick: 'Finkelstein = Fix Iodine (NaI/acetone).',
    trap: 'Aryl halides (Ph–Cl) do NOT undergo Finkelstein!'
  },
  {
    id: 'u16-swarts', chapterId: 'u16', name: 'Swarts Reaction',
    syncTag: 'Conflict / Verify Alert', citation: 'AllReactions.pdf #48 (HgF2 typo) vs NCERT Ch. 6',
    substrate: 'R–Cl or R–Br',
    reagent: 'AgF, Hg₂F₂, CoF₂ or SbF₃',
    product: 'R–F (alkyl fluoride)',
    condition: 'Heating with heavy-metal fluorides',
    type: 'Halogen Exchange',
    mechanism: 'Controlled halogen exchange producing alkyl fluorides safely (direct F₂ reaction is explosive).',
    hint1: 'Need a metallic fluoride that avoids explosive F₂ gas.',
    hint2: 'Verify exact mercurous formula: Hg₂F₂ (NOT HgF₂).',
    trick: 'Swarts = Silver/Mercurous Fluoride → R–F.',
    trap: 'CONFLICT ALERT: AllReactions.pdf #48 prints "HgF2" — exact NCERT formula is Hg₂F₂.'
  },
  {
    id: 'u16-wurtz-fittig', chapterId: 'u16', name: 'Wurtz-Fittig & Fittig Reactions',
    syncTag: 'NCERT Core', citation: 'Halogen_Theory.pdf · NCERT Ch. 6',
    substrate: 'Ar–X + R–X (Wurtz-Fittig) | 2 Ar–X (Fittig)',
    reagent: '2 Na / dry ether',
    product: 'Ar–R (alkylbenzene) | Ar–Ar (diphenyl)',
    condition: 'Strictly anhydrous ether',
    type: 'Coupling',
    mechanism: 'Analogous to Wurtz coupling on aromatic halides: Fittig couples two aryl halides to biphenyl; Wurtz-Fittig couples one aryl + one alkyl halide to alkylbenzene (e.g. PhCl + CH₃Cl → toluene).',
    hint1: '2 aryl → Fittig; 1 aryl + 1 alkyl → Wurtz-Fittig.',
    hint2: 'Solvent must be dry ether.',
    trick: 'Wurtz = R+R, Fittig = Ph+Ph, Wurtz-Fittig = Ph+R.',
    trap: 'Byproducts R–R and Ar–Ar also form in Wurtz-Fittig.'
  },
  {
    id: 'u16-haloarene-paradox', chapterId: 'u16', name: 'Haloarene Paradox & Dow’s Hydrolysis',
    syncTag: 'NCERT Core', citation: 'Halogen_Theory.pdf · Guardrail #5',
    substrate: 'Chlorobenzene (C₆H₅Cl)',
    reagent: 'EAS (NO₂⁺/Cl⁺) OR aq. NaOH (623 K, 300 atm) → H⁺',
    product: 'o-/p-substituted chlorobenzene (slow!) | Phenol (Dow process)',
    condition: 'NO normal SN1/SN2 (partial double bond, sp² C, phenyl cation unstable)',
    type: 'Haloarene Reactivity',
    mechanism: 'Partial double bond via lone-pair resonance shortens C–Cl bond (169 pm vs 177 pm). Adding –NO₂ at o/p positions lowers hydrolysis temp dramatically: 1 –NO₂ (443 K), 2 –NO₂ (368 K), 3 –NO₂ (picryl chloride → warm H₂O only!).',
    hint1: 'Why does −I control reactivity while +M controls orientation?',
    hint2: 'Check the exact conditions for chlorobenzene → phenol: 623 K, 300 atm!',
    trick: 'Halogens: Deactivating (−I) yet o,p-Directing (+M)!',
    trap: 'GUARDRAIL #5: Mild aq. NaOH at room temp does NOT hydrolyse chlorobenzene!'
  },
  {
    id: 'u16-polyhalogen', chapterId: 'u16', name: 'Polyhalogen Compounds & Environmental Effects',
    syncTag: 'NCERT Core', citation: 'Halogen_Theory.pdf · UP Board & NCERT Ch. 6',
    substrate: 'CHCl₃, CHI₃, CCl₄, Freon-12 (CCl₂F₂), DDT',
    reagent: 'Air/Light · Storage · Uses · Toxicity',
    product: 'CHCl₃ + O₂/hν → COCl₂ (phosgene, poisonous!)',
    condition: 'Store CHCl₃ in dark amber bottles filled to brim + 1% ethanol (converts COCl₂ → harmless diethyl carbonate)',
    type: 'Board & Environmental',
    mechanism: 'CHI₃ (iodoform): yellow antiseptic (due to liberated I₂). CCl₄ (pyrene): liver cancer, ozone depleter. Freon-12 (CCl₂F₂): CFC refrigerant generating Cl• radicals that catalytically destroy stratospheric ozone. DDT: non-biodegradable, biomagnifies in food chain fat tissue.',
    hint1: 'What poisonous gas forms when chloroform sits in sunlight + air?',
    hint2: '1% ethanol traps phosgene as non-toxic diethyl carbonate.',
    trick: 'CHCl₃ = dark bottle + 1% EtOH stops phosgene (COCl₂).',
    trap: 'Do NOT write that iodoform acts directly as antiseptic — liberated FREE I₂ gives the antiseptic action!'
  },
  {
    id: 'u16-vinyl-allyl-benzyl', chapterId: 'u16', name: 'Vinyl vs Allyl vs Benzyl vs Aryl Halides',
    syncTag: 'Notes Extra / Trick', citation: 'Merge.pdf (KGS, OCR-cleaned) · Halogen_Theory.pdf',
    substrate: 'C=C–X (Vinyl) · C=C–C–X (Allyl) · Ph–C–X (Benzyl) · Ph–X (Aryl)',
    reagent: 'AgNO₃ / SN1 / SN2 reactivity check',
    product: 'SN1: Benzyl > Allyl > 3° > 2° > 1° ≫ Vinyl ≈ Aryl (inert!)',
    condition: 'Aryl & Vinyl: resonance gives partial double-bond C–X (sp² C) + electron-rich repulsion → needs 623 K, 300 atm!',
    type: 'Classification & Reactivity',
    mechanism: 'Vinyl (CH₂=CH–X) and Aryl (C₆H₅–X) halides resist normal SN attack because lone pair resonance creates a strong partial double bond, sp² C holds X tightly, and electron-rich π-cloud repels nucleophiles. Allylic (CH₂=CH–CH₂–X) and Benzylic (Ph–CH₂–X) halides give resonance-stabilised carbocations → instant precipitate with AgNO₃!',
    hint1: 'Check the hybridisation of the carbon holding the halogen: sp² (Vinyl/Aryl) vs sp³ (Allyl/Benzyl)!',
    hint2: 'Note OCR fix: KGS notes "3000m" means 300 atm, "Cone 1,504" means Conc. H₂SO₄, "Fridel craft" means Friedel-Crafts.',
    trick: 'B-A Fast (Benzyl & Allyl = Resonance Hero); V-A Dead (Vinyl & Aryl = sp² locked!).',
    trap: 'Chlorobenzene and vinyl chloride give NO precipitate with cold aq. AgNO₃!'
  },
  {
    id: 'u16-leaving-group', chapterId: 'u16', name: 'Leaving-Group Ability Rule (Conjugate Acid Strength)',
    syncTag: 'Notes Extra / Trick', citation: 'Merge.pdf (KGS) · GOC_Theory.pdf',
    substrate: 'Leaving group A⁻ departing from R–A',
    reagent: 'Compare conjugate acid H–A strength (stronger acid → weaker base → better LG!)',
    product: 'N₂ (best!) > TfO⁻ > TsO⁻ > I⁻ > Br⁻ > Cl⁻ > H₂O > F⁻ ≫ OH⁻, NH₂⁻',
    condition: 'Neutral H₂O leaves easily (protonate –OH first with Conc. H₂SO₄ / HBr!); OH⁻ and NH₂⁻ are TERRIBLE leaving groups.',
    type: 'GOC / SN Mechanism',
    mechanism: 'Leaving ability of A⁻ ∝ acid strength of H–A (stability of A⁻ after leaving). Because HI is the strongest hydrohalic acid, I⁻ > Br⁻ > Cl⁻ > F⁻. Protonating –OH → –OH₂⁺ turns terrible OH⁻ into great neutral H₂O; similarly NH₃ beats NH₂⁻, and N₂⁺ (diazonium) is the undisputed king of leaving groups!',
    hint1: 'Pair the leaving group with H⁺ and ask: which is the strongest acid?',
    hint2: 'Remember why alcohol needs HBr/H₂SO₄ (not NaBr alone!) to substitute –OH.',
    trick: 'Hindi Cue: "Jo jitna shaant aur kamzor base hoga, utni aaraam se ghar chhod ke jayega!" (N₂ > TsO⁻ > I⁻ > Br⁻ > Cl⁻ > F⁻).',
    trap: 'Never kick out OH⁻ directly with Br⁻ in neutral solution — protonate it to H₂O first!'
  },
  {
    id: 'u16-mark-3step', chapterId: 'u16', name: 'Markovnikov / Anti-Mark Position-Shift (3-Step Conversions)',
    syncTag: 'NCERT Core', citation: 'Merge.pdf (KGS, OCR-cleaned) · NCERT Ch. 6',
    substrate: '1-Bromopropane ↔ 2-Bromopropane · Propene → Propan-1-ol / Butanenitrile',
    reagent: 'Step 1: alc. KOH (E2 → propene) · Step 2: HBr / HBr+Peroxide · Step 3: KCN / aq. KOH',
    product: 'Cleanly shifts –Br between C-1 and C-2 in 2 steps (and extends chain in 3 steps via KCN!)',
    condition: 'Use HBr + Peroxide ONLY for C-1 (anti-Mark); plain HBr for C-2 (Mark)!',
    type: 'Conversion Drill',
    mechanism: 'To move Br from C-1 to C-2: CH₃CH₂CH₂Br —[alc. KOH, Δ]→ CH₃CH=CH₂ —[HBr]→ CH₃CH(Br)CH₃. Reverse (C-2 → C-1): CH₃CH(Br)CH₃ —[alc. KOH, Δ]→ CH₃CH=CH₂ —[HBr, R₂O₂]→ CH₃CH₂CH₂Br. Add KCN as step 3 to gain +1 carbon!',
    hint1: 'Position shift rule: Eliminate to alkene FIRST (alc. KOH), then re-add HBr with or without peroxide!',
    hint2: 'OCR fix from notes: "HBY" = HBr.',
    trick: 'Position Shift Mantra: "Hatao (alc. KOH) → Lagao (HBr ± Peroxide)"!',
    trap: 'GUARDRAIL #1: Never write HCl + peroxide to put Cl at C-1 — use HBr + peroxide!'
  },

  /* ---------- UNIT 17: ALCOHOLS, PHENOLS, ETHERS, CARBONYLS & ACIDS ---------- */
  {
    id: 'u17-cu-573', chapterId: 'u17', name: 'Hot Copper Dehydrogenation (Cu / 573 K)',
    syncTag: 'NCERT Core', citation: 'AlcoholEther_Theory.pdf · Guardrail #6',
    substrate: '1°, 2° or 3° Alcohol vapour',
    reagent: 'Cu / 573 K',
    product: '1° → Aldehyde | 2° → Ketone | 3° → Alkene (dehydration!)',
    condition: '300 °C = 573 K',
    type: 'Alcohol Oxidation',
    mechanism: '1° and 2° alcohols possess α-H and undergo dehydrogenation (−H₂) to carbonyls without over-oxidation. 3° alcohols lack α-H and undergo dehydration (−H₂O) to an alkene (e.g., tert-butanol → 2-methylpropene).',
    hint1: 'Count α-hydrogens on the carbinol carbon!',
    hint2: 'Zero α-H on 3° alcohol → cannot lose H₂, so loses H₂O!',
    trick: 'Cu/573 K: 1° Ald, 2° Ket, 3° AlkENE.',
    trap: 'GUARDRAIL #6: tert-Butyl alcohol + Cu/573 K gives 2-methylpropene, NOT a ketone!'
  },
  {
    id: 'u17-oxidants', chapterId: 'u17', name: 'Selective Alcohol Oxidants (PCC vs CrO₃ vs KMnO₄)',
    syncTag: 'NCERT Core', citation: 'AlcoholEther_Theory.pdf · NCERT Ch. 7',
    substrate: '1° Alcohol (RCH₂OH) or allylic/benzylic alcohol',
    reagent: 'PCC (CH₂Cl₂) · anhyd. CrO₃ · Jones (CrO₃/H₂SO₄) · KMnO₄/H⁺ · MnO₂',
    product: 'PCC / anhyd. CrO₃ → Aldehyde | Jones / KMnO₄ → Carboxylic acid | MnO₂ → Allylic/Benzylic carbonyl',
    condition: 'Anhydrous medium stops at aldehyde; aqueous acid forms hydrate → over-oxidises to –COOH',
    type: 'Oxidation',
    mechanism: 'In water, RCHO hydrates to gem-diol RCH(OH)₂ which strong oxidants oxidise further to RCOOH. PCC (pyridinium chlorochromate in CH₂Cl₂) lacks water, stopping cleanly at RCHO while sparing C=C double bonds.',
    hint1: 'Is water present in the oxidising reagent?',
    hint2: 'PCC = non-aqueous = stops at aldehyde and leaves C=C intact.',
    trick: 'PCC = Polite Controlled Cr (stops at Aldehyde!).',
    trap: 'KMnO₄ oxidises 1° alcohol all the way to carboxylic acid (and cleaves C=C too!).'
  },
  {
    id: 'u17-williamson', chapterId: 'u17', name: 'Williamson Ether Synthesis',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #50 · Guardrail #7',
    substrate: 'R–O⁻Na⁺ + R′–X',
    reagent: 'SN2 displacement (require 1° / methyl halide!)',
    product: 'R–O–R′ + NaX',
    condition: 'Block 3° alkyl halide (gives E2 alkene instead!)',
    type: 'Ether Prep',
    mechanism: 'For tert-butyl methyl ether, you MUST react (CH₃)₃C–O⁻Na⁺ + CH₃Br. If you flip it to (CH₃)₃C–Br + CH₃O⁻Na⁺, steric hindrance blocks SN2 and E2 elimination produces 2-methylpropene!',
    hint1: 'Always put the BULKY group on the alkoxide (O⁻Na⁺) and keep the halide 1°/methyl.',
    hint2: 'Can you make diphenyl ether via Ph–Br + PhO⁻? NO (aryl halide fails SN2).',
    trick: 'Halide must be Light (Me/1°); Alkoxide can be Heavy (3°)!',
    trap: 'GUARDRAIL #7: NaOCH₃ + (CH₃)₃C–Br → 2-methylpropene (NO ether!).'
  },
  {
    id: 'u17-ether-hi', chapterId: 'u17', name: 'Ether Cleavage with Hot HI',
    syncTag: 'NCERT Core', citation: 'AlcoholEther_Theory.pdf · Guardrails #8 & #9',
    substrate: 'Mixed ether (R–O–R′)',
    reagent: 'HI (conc., Δ) — excess HI converts alcohol to 2nd halide',
    product: 'SN2 (1°/2°): smaller alkyl → R–I | SN1 (3°/benzylic): 3° → R–I | Anisole → Phenol + CH₃I',
    condition: 'Check mechanism FIRST: 3°/benzylic = SN1; 1°/2°/aryl = SN2',
    type: 'Ether Reaction',
    mechanism: '1. tert-Butyl methyl ether + HI → SN1 via stable 3° carbocation → (CH₃)₃C–I + CH₃OH (initial!). 2. Anisole + HI → partial double bond protects sp² C–O → SN2 on methyl → C₆H₅OH + CH₃I (NEVER iodobenzene!).',
    hint1: 'Can a 3° or benzylic carbocation form? If yes → SN1 gives the bulky iodide!',
    hint2: 'Does one group have an sp² aryl carbon (anisole)? Never break Ar–O!',
    trick: 'Anisole + HI = Phenol + CH₃I (forever!). 3°-butyl-OMe + HI = t-BuI + MeOH (SN1!).',
    trap: 'GUARDRAILS #8 & #9: Never produce iodobenzene from anisole + HI!'
  },
  {
    id: 'u17-phenol-br2', chapterId: 'u17', name: 'Phenol Bromination (Br₂/H₂O vs Br₂/CS₂)',
    syncTag: 'NCERT Core', citation: 'AlcoholEther_Theory.pdf · Guardrail #10',
    substrate: 'Phenol (C₆H₅OH)',
    reagent: 'Br₂ / H₂O (aq.) vs Br₂ / CS₂ or CCl₄ (273 K)',
    product: '2,4,6-Tribromophenol (white ppt) vs Mono o-/p-bromophenol (para major)',
    condition: 'Solvent polarity controls ionisation to phenoxide',
    type: 'Phenol EAS',
    mechanism: 'In polar water, phenol ionises to the ultra-activating phenoxide ion (–O⁻), driving instant trisubstitution. Non-polar CS₂/CCl₄ suppresses ionisation → clean monobromination.',
    hint1: 'Polar water = phenoxide ion = overdrive trisubstitution.',
    hint2: 'Non-polar CS₂/CCl₄ = controlled mono product.',
    trick: 'Water → Triple (2,4,6-white ppt); CS₂/CCl₄ → Single (p-major).',
    trap: 'GUARDRAIL #10: Br₂/H₂O NEVER stops at monobromophenol!'
  },
  {
    id: 'u17-reimer-tiemann', chapterId: 'u17', name: 'Reimer-Tiemann Reaction',
    syncTag: 'Notes Extra / Trick', citation: 'AllReactions.pdf #10–12 · Guardrail #13',
    substrate: 'Phenol (C₆H₅OH)',
    reagent: 'CHCl₃ + aq. NaOH (340 K), then H⁺',
    product: 'Salicylaldehyde (2-hydroxybenzaldehyde, ortho major)',
    condition: 'Electrophile = neutral dichlorocarbene (:CCl₂) | Bonus: CCl₄ + KOH → Salicylic acid',
    type: 'Named Reaction',
    mechanism: 'CHCl₃ + OH⁻ → :CCl₂ + Cl⁻ + H₂O. Neutral :CCl₂ attacks electron-rich phenoxide at ortho position → benzal chloride intermediate → hydrolyses with NaOH → acidified to salicylaldehyde (stabilised by intramolecular H-bond).',
    hint1: 'Remember the EXACT neutral attacking electrophile (zero charge!).',
    hint2: 'AllReactions.pdf #11 adds CCl₄ + KOH (RT carboxylation → salicylic acid).',
    trick: 'RTR = CHCl₃ + :CCl₂ → SalicylALDEHYDE.',
    trap: 'GUARDRAIL #13: Electrophile is :CCl₂ (neutral singlet carbene), NOT ⁺CHO or ⁺CCl₃!'
  },
  {
    id: 'u17-kolbe-schmidt', chapterId: 'u17', name: 'Kolbe-Schmidt Reaction',
    syncTag: 'Conflict / Verify Alert', citation: 'AllReactions.pdf #13 vs NCERT Ch. 7',
    substrate: 'Sodium phenoxide (Phenol + NaOH)',
    reagent: 'CO₂ (400 K, 4–7 atm), then H⁺',
    product: 'Salicylic acid (2-hydroxybenzoic acid, ortho major)',
    condition: 'NaOH → ortho major (chelation) | KOH (Notes) → para enriched',
    type: 'Named Reaction',
    mechanism: 'Weak electrophile CO₂ reacts with highly activated phenoxide ion. Small Na⁺ chelates between phenoxide O⁻ and CO₂ oxygen, directing ortho selectively.',
    hint1: 'Salicylic acid is acetylated with Ac₂O/H⁺ to form Aspirin!',
    hint2: 'Check base cation: NCERT uses NaOH → ortho salicylic acid.',
    trick: 'Kolbe = CO₂ → Carboxylic acid (Salicylic acid → Aspirin).',
    trap: 'CONFLICT ALERT: AllReactions.pdf #13 lists KOH (para/ortho); NCERT exam default is NaOH → ortho major.'
  },
  {
    id: 'u17-etard', chapterId: 'u17', name: 'Etard Reaction & Side-Chain Oxidation',
    syncTag: 'NCERT Core', citation: 'AldehydeKetoneAcid_Theory.pdf · Guardrail #12',
    substrate: 'Toluene (C₆H₅CH₃)',
    reagent: 'CrO₂Cl₂ / CS₂ (Etard) OR CrO₃ + (CH₃CO)₂O (273 K), then H₃O⁺',
    product: 'Benzaldehyde (C₆H₅CHO)',
    condition: 'Plain CrO₃ or KMnO₄/KOH → Benzoic acid (over-oxidation!)',
    type: 'Named Reaction',
    mechanism: 'Etard forms a brown chromium complex preventing further oxidation until hydrolysis. CrO₃ + Ac₂O traps the product as benzylidene diacetate before H₃O⁺ liberates PhCHO.',
    hint1: 'Look for a "stopping agent": CrO₂Cl₂ OR Ac₂O.',
    hint2: 'Without Ac₂O, plain CrO₃ pushes toluene straight to benzoic acid.',
    trick: 'Etard = Chromyl Chloride stops at CHO!',
    trap: 'GUARDRAIL #12: Plain CrO₃ ≠ benzaldehyde! It gives benzoic acid.'
  },
  {
    id: 'u17-rosenmund-stephen', chapterId: 'u17', name: 'Rosenmund & Stephen Reductions',
    syncTag: 'NCERT Core', citation: 'AldehydeKetoneAcid_Theory.pdf · NCERT Ch. 8',
    substrate: 'RCOCl (Rosenmund) | RCN (Stephen)',
    reagent: 'H₂ / Pd–BaSO₄ (Rosenmund) | SnCl₂ + HCl then H₃O⁺ (Stephen)',
    product: 'R–CHO (aldehyde)',
    condition: 'Formaldehyde (HCHO) cannot be made by Rosenmund (HCOCl unstable); DIBAL-H also reduces RCN/esters → RCHO!',
    type: 'Aldehyde Prep',
    mechanism: 'Rosenmund poisons Pd with BaSO₄/S to stop at aldehyde. Stephen reduces nitrile to iminium salt [RCH=NH₂⁺Cl⁻] which hydrolyses to RCHO.',
    hint1: 'Both are stopped partial reductions leading specifically to ALDEHYDES.',
    hint2: 'DIBAL-H at −78 °C also turns nitriles and esters into aldehydes!',
    trick: 'Rosenmund = Acid Chloride + Lindlar twin; Stephen = Cyanide + SnCl₂/HCl.',
    trap: 'Ketones cannot be prepared by Rosenmund or Stephen reductions.'
  },
  {
    id: 'u17-clemmensen-wkr', chapterId: 'u17', name: 'Clemmensen vs Wolff-Kishner Reduction',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #15–17 · NCERT Ch. 8',
    substrate: 'Aldehyde or Ketone (>C=O)',
    reagent: 'Zn–Hg / conc. HCl (Clemmensen) vs NH₂NH₂, KOH/ethylene glycol, Δ (WKR)',
    product: '>CH₂ (alkane, complete deoxygenation)',
    condition: 'Acid-sensitive groups → use WKR | Base-sensitive groups → use Clemmensen',
    type: 'Named Reaction',
    mechanism: 'Converts carbonyl directly to methylene. Bonus from AllReactions.pdf #18: Mozingo reduction uses HS–CH₂CH₂–SH + Raney Ni/H₂ (neutral medium!).',
    hint1: 'Scan the rest of the molecule for –OH, C=C (acid-sensitive) or –COOR, –X (base-sensitive).',
    hint2: 'Mozingo (from your Notes) works when BOTH acid and base hurt the molecule!',
    trick: 'Clemmensen = Acidic; WKR = Basic; Mozingo = Neutral.',
    trap: 'Never use Clemmensen on a molecule containing a tertiary alcohol or acid-labile acetal!'
  },
  {
    id: 'u17-aldol-cannizzaro', chapterId: 'u17', name: 'Aldol Condensation vs Cannizzaro Reaction',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #1–7 · Guardrail #15',
    substrate: 'α-H present (Aldol) vs Zero α-H aldehyde (Cannizzaro)',
    reagent: 'dil. NaOH / K₂CO₃ (Aldol) vs conc. NaOH 50% (Cannizzaro)',
    product: 'β-hydroxy carbonyl → α,β-unsaturated carbonyl (Aldol) | Alcohol + Carboxylate salt (Cannizzaro)',
    condition: 'Cross-aldol of TWO different α-H aldehydes → 4 products!',
    type: 'Named Reaction',
    mechanism: 'Aldol: base abstracts α-H → enolate nucleophile attacks another carbonyl → dehydration on Δ. Cannizzaro (zero α-H): OH⁻ adds → hydride (H⁻) transfer RDS → alcohol + salt (disproportionation). Cross-Cannizzaro with HCHO always oxidises HCHO to HCOO⁻!',
    hint1: 'Count α-H FIRST on every carbonyl reactant.',
    hint2: 'In Cross-Cannizzaro, whichever aldehyde is MORE reactive (HCHO > PhCHO) gets oxidised to the acid salt!',
    trick: 'α-H hai → Aldol (dil. base); α-H nahi → Cannizzaro (conc. base).',
    trap: 'GUARDRAIL #15: Cross-aldol of ethanal + propanal gives 4 products (2 self + 2 cross)!'
  },
  {
    id: 'u17-nabh4-lialh4', chapterId: 'u17', name: 'NaBH₄ vs LiAlH₄ vs DIBAL-H Selectivity',
    syncTag: 'NCERT Core', citation: 'AldehydeKetoneAcid_Theory.pdf · Guardrail #16',
    substrate: 'Polyfunctional carbonyl / acid / ester / amide / alkene',
    reagent: 'NaBH₄/MeOH · LiAlH₄/ether then H₃O⁺ · DIBAL-H (−78 °C)',
    product: 'NaBH₄ → RCHO/RCOR/RCOCl ONLY | LiAlH₄ → ALL incl. –COOH, –COOR, –CONH₂, –CN | Neither reduces isolated C=C!',
    condition: 'LiAlH₄ reacts violently with water/alcohol → use dry ether!',
    type: 'Chemoselectivity',
    mechanism: 'LiAlH₄ is a far stronger hydride donor than NaBH₄ (Al–H bond more polar than B–H). Isolated alkenes stay untouched by both; H₂/Ni reduces C=C and C=O together.',
    hint1: 'Is the group a carboxylic acid, ester, amide, or nitrile? NaBH₄ leaves it alone!',
    hint2: 'Does the molecule have an isolated C=C? Hydride donors spare C=C!',
    trick: 'NaBH₄ = "Naram" (gentle: Ald/Ket/AcCl); LiAlH₄ = "Lohar" (reduces acids, esters, amides too!).',
    trap: 'GUARDRAIL #16: NaBH₄ does NOT reduce carboxylic acids or amides!'
  },
  {
    id: 'u17-hvz-decarb', chapterId: 'u17', name: 'HVZ Reaction & Acid Derivatives',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #60 · NCERT Ch. 8',
    substrate: 'Carboxylic acid with α-H (R–CH₂–COOH)',
    reagent: 'X₂ (Cl₂/Br₂) / Red P, then H₂O',
    product: 'α-Halo carboxylic acid (R–CH(X)–COOH)',
    condition: 'Formic acid (HCOOH) lacks α-H → NO HVZ! (HCOOH uniquely gives Tollens’ & Fehling’s!)',
    type: 'Named Reaction',
    mechanism: 'Red P converts a trace of acid to acyl halide which enolises readily, undergoes α-halogenation, and swaps back via acid exchange. Also note acid derivative reactivity: RCOCl > (RCO)₂O > RCOOR > RCONH₂.',
    hint1: 'Does the carboxylic acid possess at least one α-hydrogen?',
    hint2: 'Formic acid has H attached to –COOH → reducing acid!',
    trick: 'HVZ = α-H halogenation (NO α-H in HCOOH or PhCOOH → blocked!).',
    trap: 'Note: HCOOH is the ONLY common carboxylic acid that reduces Tollens’ and Fehling’s reagents!'
  },

  /* ---------- UNIT 18: AMINES & DIAZONIUM SALTS ---------- */
  {
    id: 'u18-gabriel', chapterId: 'u18', name: 'Gabriel Phthalimide Synthesis',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #51 · Amines_Theory · Guardrail #21',
    substrate: 'Phthalimide + 1°/methyl alkyl halide (R–X)',
    reagent: '1. ethanolic KOH  2. R–X  3. aq. NaOH (or NH₂NH₂)',
    product: 'Pure aliphatic 1° amine (R–NH₂) — zero 2°/3° contamination!',
    condition: 'Fails for aromatic amines (aniline) & 3° halides',
    type: 'Amine Prep',
    mechanism: 'Potassium phthalimide acts as an SN2 nucleophile attacking R–X cleanly once. Aryl halides (Ph–Cl) resist SN2 due to resonance partial double bond, so aniline CANNOT be prepared.',
    hint1: 'Can the halide undergo backside SN2?',
    hint2: 'Because it stops cleanly at mono-alkylation, purity is 100% 1° aliphatic.',
    trick: 'Gabriel = Pure Aliphatic 1° ONLY (Aniline NOT allowed!).',
    trap: 'GUARDRAIL #21: Never select Gabriel phthalimide to prepare aniline or p-toluidine!'
  },
  {
    id: 'u18-hofmann', chapterId: 'u18', name: 'Hofmann Bromamide Degradation',
    syncTag: 'NCERT Core', citation: 'AllReactions.pdf #31 · Amines_Theory.pdf',
    substrate: 'Primary amide (R–CONH₂ or Ar–CONH₂)',
    reagent: 'Br₂ + aq./alc. NaOH (4 eq. base)',
    product: 'R–NH₂ (1 carbon LESS) + Na₂CO₃ + 2 NaBr + 2 H₂O',
    condition: 'Migrating chiral carbon retains configuration!',
    type: 'Named Reaction',
    mechanism: 'N-bromoamide → anion → concerted migration with loss of Br⁻ → isocyanate (R–N=C=O) → hydrolyses + loses CO₂ → 1° amine. Works on benzamide → aniline!',
    hint1: 'Count carbons: carbonyl C is lost as CO₃²⁻.',
    hint2: 'Unlike Gabriel, aromatic amides work beautifully!',
    trick: 'Hofmann = Remove C=O, keep stereochemistry (retention).',
    trap: 'Uses 1° amide (–CONH₂), NOT 2° or 3° amide.'
  },
  {
    id: 'u18-aniline-nitration', chapterId: 'u18', name: 'Aniline Direct Nitration & Acetylation Protection',
    syncTag: 'NCERT Core', citation: 'Amines_Theory.pdf · Guardrails #18 & #19',
    substrate: 'Aniline (C₆H₅NH₂)',
    reagent: 'conc. HNO₃ + conc. H₂SO₄ (288 K) vs Ac₂O/py → HNO₃/H₂SO₄ → H₃O⁺',
    product: 'Direct: 51% para + 47% meta + 2% ortho | Protected: clean p-nitroaniline!',
    condition: 'Friedel-Crafts COMPLETELY FAILS on aniline (AlCl₃ salt formation)!',
    type: 'Aromatic Amine EAS',
    mechanism: 'Strong acid protonates –NH₂ to –NH₃⁺ (anilinium ion, strongly meta-directing & deactivating), giving 47% meta! Acetylation to acetanilide pulls N lone pair into amide C=O resonance, moderating activation so bromination/nitration gives clean mono-para product.',
    hint1: 'Why does almost half the product end up at the meta position?',
    hint2: 'Always check exact percentage: 51% p, 47% m, 2% o!',
    trick: 'Aniline + Direct Acid = Anilinium (47% meta!). Wrap it with Ac₂O first!',
    trap: 'GUARDRAILS #18 & #19: Aniline + Br₂/H₂O → 2,4,6-tribromoaniline (white ppt); Aniline + AlCl₃ → NO Friedel-Crafts!'
  },
  {
    id: 'u18-basicity', chapterId: 'u18', name: 'Amine Basicity (Gas vs Aqueous Methyl / Ethyl)',
    syncTag: 'Conflict / Verify Alert', citation: 'Amines_Theory.pdf · Guardrail #20',
    substrate: 'NH₃, 1°, 2°, 3° aliphatic amines & Aniline',
    reagent: 'Phase & Alkyl-group check',
    product: 'Gas: 3° > 2° > 1° > NH₃ | Aq. Me: 2° > 1° > 3° > NH₃ | Aq. Et: 2° > 3° > 1° > NH₃',
    condition: 'Always verify phase (gas vs aqueous) before ranking!',
    type: 'Basicity Order',
    mechanism: 'Three competing factors in water: +I effect (favours 3°), H-bond hydration of conjugate ammonium ion (favours 1°), and steric crowding (hinders 3°). Net result gives 2° winning in BOTH aq. Me and aq. Et. Aniline is far weaker (pK_b 9.38) due to lone-pair delocalisation into ring.',
    hint1: 'Gas phase has NO water → pure +I effect.',
    hint2: 'Aq. Methyl = "213"; Aq. Ethyl = "231" (NH₃ always last).',
    trick: 'Gas = 321 | Aq-Me = 213 | Aq-Et = 231.',
    trap: 'GUARDRAIL #20: Never answer 2° > 1° > 3° if the question specifies GAS phase!'
  },
  {
    id: 'u18-diazonium', chapterId: 'u18', name: 'Benzenediazonium Chloride Replacement Hub',
    syncTag: 'NCERT Core', citation: 'Amines_Theory.pdf · Guardrail #22',
    substrate: 'C₆H₅N₂⁺Cl⁻ (prepared from aniline + NaNO₂/HCl at 273–278 K)',
    reagent: 'Cu₂Cl₂/HCl · Cu₂Br₂/HBr · CuCN · KI · HBF₄/Δ · H₃PO₂ or EtOH · warm H₂O (283 K) · Phenol/Aniline (coupling)',
    product: 'PhCl · PhBr · PhCN · PhI · PhF · Benzene · Phenol · p-Hydroxy/Aminoazobenzene (orange/yellow dye)',
    condition: 'Keep diazotisation ice-cold (0–5 °C) or it decomposes to phenol!',
    type: 'Diazonium Hub',
    mechanism: '–N₂⁺ is an exceptional leaving group (leaves as stable N₂ gas). H₃PO₂ oxidises to H₃PO₃ (and EtOH to CH₃CHO) while reducing diazonium to benzene. Phenol coupling runs at pH 9–10 (orange dye); aniline coupling runs at pH 4–5 (yellow dye).',
    hint1: 'KI needs NO copper catalyst; HBF₄ + heat gives Ph–F (Balz-Schiemann).',
    hint2: 'Both H₃PO₂ AND ethanol give plain BENZENE!',
    trick: 'H₃PO₂/EtOH → H (benzene); Warm H₂O → OH (phenol); KI → I; HBF₄/Δ → F.',
    trap: 'GUARDRAIL #22: Do NOT add Cu₂Cl₂ for KI or HBF₄ — they work without copper!'
  }
];

/* Step-by-Step Interactive Mechanism Player Sequences */
export const MECHANISMS = [
  {
    id: 'mech-sn1', title: 'S<sub>N</sub>1 Solvolysis (tert-Butyl Bromide)', chapterId: 'u16',
    citation: 'Halogen_Theory.pdf · NCERT Ch. 6',
    steps: [
      { stage: 'Step 1 (Slow · RDS)', prompt: 'What happens first in polar protic solvent (H₂O/EtOH)?', guess: 'Heterolytic C–Br bond cleavage → planar 3° carbocation (CH₃)₃C⁺ + Br⁻', options: ['Heterolytic C–Br cleavage → planar (CH₃)₃C⁺', 'Backside attack by OH⁻ forming pentacoordinate TS', 'Loss of β-proton forming alkene immediately'], answer: 0, svgType: 'carbocation', note: 'Rate = k[(CH₃)₃CBr] — depends ONLY on substrate concentration (first order).' },
      { stage: 'Step 2 (Fast)', prompt: 'How does the nucleophile (H₂O/OH⁻) attack the planar sp² carbocation?', guess: 'Equal probability from front and back lobes → racemic (±) mixture', options: ['Equal front & back attack → racemic (±) alcohol', 'Strictly backside attack → 100% inversion', 'Strictly frontside attack → 100% retention'], answer: 0, svgType: 'racemic', note: 'Note: due to ion-pair shielding, slight excess inversion sometimes occurs in real lab solutions.' }
    ]
  },
  {
    id: 'mech-sn2', title: 'S<sub>N</sub>2 Displacement (Methyl/1° Bromide)', chapterId: 'u16',
    citation: 'Halogen_Theory.pdf · NCERT Ch. 6',
    steps: [
      { stage: 'Single Concerted Step', prompt: 'Where does the OH⁻ nucleophile attack C–Br in polar aprotic solvent (DMSO/acetone)?', guess: '180° opposite (backside) to leaving Br⁻ → pentacoordinate TS → Walden inversion', options: ['180° backside attack → trigonal bipyramidal TS', 'C–Br breaks completely first giving CH₃⁺', 'Frontside attack forming 4-membered ring'], answer: 0, svgType: 'sn2ts', note: 'Rate = k[RBr][OH⁻] (second order, 1-peak energy diagram). No rearrangement possible!' }
    ]
  },
  {
    id: 'mech-aldol', title: 'Base-Catalysed Aldol Condensation (Ethanal)', chapterId: 'u17',
    citation: 'AldehydeKetoneAcid_Theory.pdf · NCERT Ch. 8',
    steps: [
      { stage: 'Step 1 (Enolate Formation)', prompt: 'What does dil. OH⁻ abstract from the first CH₃CHO molecule?', guess: 'An acidic α-hydrogen → resonance-stabilised enolate carbanion (⁻CH₂–CHO)', options: ['α-Hydrogen → enolate (⁻CH₂–CHO)', 'Aldehydic H → acyl anion', 'Oxygen protonation → oxonium'], answer: 0, svgType: 'enolate', note: 'Zero α-H aldehydes cannot form enolate → undergo Cannizzaro instead!' },
      { stage: 'Step 2 (C–C Bond Formation)', prompt: 'Enolate attacks the carbonyl carbon of a second CH₃CHO molecule to give:', guess: 'Alkoxide → protonated to 3-hydroxybutanal (β-hydroxyaldehyde / aldol)', options: ['3-Hydroxybutanal (aldol)', 'But-2-enoic acid directly', 'Sodium ethanoate + ethanol'], answer: 0, svgType: 'aldol', note: 'Notice new C–C bond between α-carbon of molecule 1 and carbonyl C of molecule 2.' },
      { stage: 'Step 3 (Dehydration on Heating)', prompt: 'Heating the β-hydroxyaldehyde loses H₂O to form:', guess: 'But-2-enal (conjugated α,β-unsaturated aldehyde)', options: ['But-2-enal (conjugated alkene)', 'But-3-enal (isolated alkene)', 'Butan-1,3-diol'], answer: 0, svgType: 'enone', note: 'Conjugation between C=C and C=O drives dehydration forward!' }
    ]
  },
  {
    id: 'mech-reimer', title: 'Reimer-Tiemann Reaction (Phenol → Salicylaldehyde)', chapterId: 'u17',
    citation: 'AllReactions.pdf #10 · Guardrail #13',
    steps: [
      { stage: 'Step 1 (Carbene Generation)', prompt: 'CHCl₃ reacts with aq. NaOH to generate which neutral electrophile?', guess: 'Dichlorocarbene (:CCl₂) via ⁻CCl₃ losing Cl⁻', options: ['Neutral dichlorocarbene (:CCl₂)', 'Trichloromethyl cation (⁺CCl₃)', 'Formyl cation (⁺CHO)'], answer: 0, svgType: 'carbene', note: ':CCl₂ has only 6 valence electrons on carbon → strong neutral electrophile!' },
      { stage: 'Step 2 (Ortho Attack & Hydrolysis)', prompt: ':CCl₂ attacks phenoxide ring to form –CHCl₂; hydrolysis with NaOH + acidification yields:', guess: 'Salicylaldehyde (2-hydroxybenzaldehyde, ortho major)', options: ['Salicylaldehyde (o-hydroxybenzaldehyde)', 'Salicylic acid', 'Benzaldehyde'], answer: 0, svgType: 'salicyl', note: 'Replacing CHCl₃ with CCl₄ + KOH gives salicylic acid (AllReactions #11).' }
    ]
  },
  {
    id: 'mech-eas', title: 'Electrophilic Aromatic Substitution (Benzene Nitration)', chapterId: 'u15',
    citation: 'Hydrocarbon_Theory.pdf · NCERT Unit 15',
    steps: [
      { stage: 'Step 1 (Electrophile Generation)', prompt: 'In conc. HNO₃ + conc. H₂SO₄, which species acts as the base and which electrophile forms?', guess: 'HNO₃ acts as a BASE accepting H⁺ from H₂SO₄ → nitronium ion (NO₂⁺)', options: ['HNO₃ acts as base → NO₂⁺ (nitronium ion)', 'H₂SO₄ acts as base → SO₃H⁻', 'NO₂• free radical forms'], answer: 0, svgType: 'eas1', note: 'Classic NEET trick: HNO₃ is a base in the nitrating mixture!' },
      { stage: 'Step 2 (Arenium σ-Complex · RDS)', prompt: 'NO₂⁺ attacks π-cloud to break aromaticity forming a carbocation intermediate:', guess: 'Wheland / σ-complex (resonance-stabilised, sp³ carbon at attack site)', options: ['Resonance-stabilised arenium σ-complex', 'Concerted backside SN2 transition state', 'Benzyne intermediate'], answer: 0, svgType: 'eas2', note: 'Rate-determining step because aromaticity is temporarily lost.' },
      { stage: 'Step 3 (Fast Deprotonation)', prompt: 'HSO₄⁻ removes H⁺ from the sp³ carbon to yield:', guess: 'Nitrobenzene (aromaticity restored!)', options: ['Nitrobenzene + H₂SO₄ regenerated', 'Cyclohexadiene dinitro derivative', 'Aniline directly'], answer: 0, svgType: 'eas3', note: 'Fast step — huge driving force is recovery of 150 kJ/mol aromatic stabilisation.' }
    ]
  }
];

/* Parameterized Mutant Generator Templates (NCERT Intext / Exercise -> infinite variants) */
export const MUTANT_TEMPLATES = [
  {
    id: 'mut-williamson',
    chapterId: 'u17',
    source: 'NCERT Ch. 7 Exercise · Guardrail #7',
    title: 'Williamson Ether Variant',
    variants: [
      { r1: '(CH<sub>3</sub>)<sub>3</sub>C–O<sup>−</sup>Na<sup>+</sup>', r2: 'CH<sub>3</sub>Br', ans: '(CH<sub>3</sub>)<sub>3</sub>C–O–CH<sub>3</sub> (tert-butyl methyl ether)', trap: '2-methylpropene', reason: 'Methyl halide undergoes rapid SN2 with 3° alkoxide.' },
      { r1: 'CH<sub>3</sub>O<sup>−</sup>Na<sup>+</sup>', r2: '(CH<sub>3</sub>)<sub>3</sub>C–Br', ans: '(CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub> (2-methylpropene, E2!)', trap: 'tert-butyl methyl ether', reason: '3° halide blocks SN2 and undergoes E2 elimination instead!' },
      { r1: 'C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>Na<sup>+</sup>', r2: 'CH<sub>3</sub>I', ans: 'C<sub>6</sub>H<sub>5</sub>–O–CH<sub>3</sub> (anisole)', trap: 'phenol + CH₃OH', reason: 'Phenoxide attacks methyl iodide cleanly via SN2.' },
      { r1: 'CH<sub>3</sub>O<sup>−</sup>Na<sup>+</sup>', r2: 'C<sub>6</sub>H<sub>5</sub>Br', ans: 'No reaction (aryl halide resists S<sub>N</sub>2)', trap: 'anisole', reason: 'C(sp²)–Br has partial double-bond character.' }
    ]
  },
  {
    id: 'mut-cu573',
    chapterId: 'u17',
    source: 'NCERT Ch. 7 Intext · Guardrail #6',
    title: 'Alcohol + Cu / 573 K Variant',
    variants: [
      { r1: 'CH<sub>3</sub>CH<sub>2</sub>OH (1°)', r2: 'Cu / 573 K', ans: 'CH<sub>3</sub>CHO (ethanal)', trap: 'ethene', reason: '1° alcohol loses H₂ → aldehyde.' },
      { r1: '(CH<sub>3</sub>)<sub>2</sub>CHOH (2°)', r2: 'Cu / 573 K', ans: 'CH<sub>3</sub>COCH<sub>3</sub> (propanone)', trap: 'propene', reason: '2° alcohol loses H₂ → ketone.' },
      { r1: '(CH<sub>3</sub>)<sub>3</sub>COH (3°)', r2: 'Cu / 573 K', ans: '(CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub> (2-methylpropene)', trap: 'tert-butyl ketone', reason: '3° alcohol lacks α-H → dehydrates to alkene!' }
    ]
  },
  {
    id: 'mut-red',
    chapterId: 'u17',
    source: 'NCERT Ch. 8 Intext · Guardrail #16',
    title: 'Selective Hydride Reduction Variant',
    variants: [
      { r1: 'CH<sub>3</sub>CH=CH–CHO', r2: 'NaBH<sub>4</sub> / MeOH', ans: 'CH<sub>3</sub>CH=CH–CH<sub>2</sub>OH (C=C intact!)', trap: 'CH₃CH₂CH₂CH₂OH', reason: 'NaBH₄ reduces aldehyde selectively and spares C=C.' },
      { r1: 'HOOC–CH<sub>2</sub>–CO–CH<sub>3</sub>', r2: 'NaBH<sub>4</sub> / MeOH', ans: 'HOOC–CH<sub>2</sub>–CH(OH)–CH<sub>3</sub> (–COOH untouched)', trap: 'HOCH₂–CH₂–CH(OH)–CH₃', reason: 'NaBH₄ CANNOT reduce carboxylic acids!' },
      { r1: 'HOOC–CH<sub>2</sub>–CO–CH<sub>3</sub>', r2: 'LiAlH<sub>4</sub> / ether, H<sub>3</sub>O<sup>+</sup>', ans: 'HOCH<sub>2</sub>–CH<sub>2</sub>–CH(OH)–CH<sub>3</sub> (both reduced)', trap: 'HOOC–CH₂–CH(OH)–CH₃', reason: 'LiAlH₄ reduces both ketone and carboxylic acid.' },
      { r1: 'CH<sub>3</sub>CONH<sub>2</sub> (acetamide)', r2: 'LiAlH<sub>4</sub> / ether, H<sub>3</sub>O<sup>+</sup>', ans: 'CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> (ethanamine)', trap: 'CH₃CH₂OH', reason: 'LiAlH₄ converts amide –CONH₂ to amine –CH₂NH₂!' }
    ]
  },
  {
    id: 'mut-diazonium',
    chapterId: 'u18',
    source: 'NCERT Ch. 9 Exercise · Guardrail #22',
    title: 'Diazonium Salt Replacement Variant',
    variants: [
      { r1: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', r2: 'H<sub>3</sub>PO<sub>2</sub> + H<sub>2</sub>O', ans: 'C<sub>6</sub>H<sub>6</sub> (benzene)', trap: 'phenol', reason: 'H₃PO₂ reduces diazonium salt to benzene (oxidises to H₃PO₃).' },
      { r1: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', r2: 'H<sub>2</sub>O, warm (283 K)', ans: 'C<sub>6</sub>H<sub>5</sub>OH (phenol)', trap: 'benzene', reason: 'Warm water hydrolyses diazonium salt to phenol.' },
      { r1: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', r2: 'KI (no Cu needed)', ans: 'C<sub>6</sub>H<sub>5</sub>I (iodobenzene)', trap: 'no reaction without Cu', reason: 'I⁻ displaces N₂ smoothly without any catalyst!' },
      { r1: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', r2: 'HBF<sub>4</sub>, then Δ', ans: 'C<sub>6</sub>H<sub>5</sub>F (fluorobenzene)', trap: 'benzene', reason: 'Balz-Schiemann thermal decomposition of ArN₂⁺BF₄⁻.' }
    ]
  }
];
