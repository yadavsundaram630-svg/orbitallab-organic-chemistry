/* =====================================================================
   engine/mechanismCinema.js
   Full Animated Step-by-Step Mechanism Cinema (Zero heavy video files!)
   18 Complete NCERT Mechanisms:
     SN1, SN2, E1, E2, Markovnikov + Hydride Shift, Anti-Mark HBr Radical,
     EAS Nitration, Friedel-Crafts Alkylation, Alcohol Dehydration, Aldol,
     Cannizzaro, Reimer-Tiemann (:CCl₂), Kolbe-Schmidt, Diazonium Prep &
     Coupling, Esterification, Nu-Addition to C=O, Hoffmann Bromamide,
     Lucas / Iodoform / Hinsberg.
   Features: glowing electron pair dots moving along SVG curved arrows,
   breaking dashed-rose bonds fading, forming teal bonds, charge badges,
   carbocation rearrangement hop, leaving group drift, SN2 180° umbrella
   inversion vs SN1 racemic, Trap Freeze-Frame amber pause!
   Plus: Reaction Coordinate Sync slider SVG & Before/After Swipe helper!
   ===================================================================== */

export const CINEMA_MECHANISMS = [
  {
    id: 'sn1', title: 'SN1 Solvolysis (3° Alkyl Halide)', chapterId: 'u16',
    steps: [
      { stage: 'Step 1 · Slow RDS', caption: 'C–Br bond breaks heterolytically; Br⁻ drifts away leaving planar 3° carbocation.', maam: 'Pehle slow step mein C–Br bond tootega aur planar carbocation banega.', trap: null, scene: 'leave', left: '(CH₃)₃C', bond: 'break', right: 'Br⁻', charge: '+', arrow: true },
      { stage: 'Step 2 · Fast Attack', caption: 'Planar sp² C⁺ is attacked equally from front (50%) and back (50%) → Racemic (±) mixture!', maam: 'Carbocation flat hai, to nucleophile aage aur peeche dono side se 50–50 attack karega!', trap: 'Racemic (±) mixture — optically inactive by external compensation!', scene: 'racemic', left: 'H₂O', bond: 'form', right: 'C⁺(CH₃)₃', charge: '±', arrow: true }
    ]
  },
  {
    id: 'sn2', title: 'SN2 Backside Displacement (1° Halide)', chapterId: 'u16',
    steps: [
      { stage: 'Single Concerted Step', caption: 'OH⁻ attacks 180° opposite to Br⁻ forming pentacoordinate TS [δ⁻HO···C···Brδ⁻]‡.', maam: 'SN2 ek hi step mein hota hai — peeche se attack, jaise tez hawa mein chhaata palat jaaye!', trap: null, scene: 'invert', left: 'HO⁻', bond: 'both', right: 'Br⁻', charge: 'δ⁻', arrow: true },
      { stage: 'Walden Inversion', caption: 'C–O bond solidifies while Br⁻ floats off — configuration flips 100% (umbrella inversion)!', maam: 'Inverted product locked! Koi carbocation nahi, koi rearrangement nahi.', trap: 'Sterics control rate: Me > 1° > 2° > 3°.', scene: 'leave', left: 'HO–C(R)(H)', bond: 'form', right: 'Br⁻', charge: '', arrow: false }
    ]
  },
  {
    id: 'e1', title: 'E1 Elimination (Unimolecular)', chapterId: 'u16',
    steps: [
      { stage: 'Step 1 · Ionisation', caption: 'C–X breaks slowly to form carbocation intermediate (rearrangement possible!).', maam: 'E1 ka pehla step bilkul SN1 jaisa — pehle stable carbocation banao.', trap: 'Check 1,2-hydride or methyl shift before removing β-H!', scene: 'leave', left: 'R₂CH–C⁺R₂', bond: 'break', right: 'X⁻', charge: '+', arrow: true },
      { stage: 'Step 2 · β-H Loss', caption: 'Weak base removes β-proton → Saytzeff (more substituted) alkene major.', maam: 'Ab weak base β-H nikalega aur zyada stable Saytzeff alkene banega.', trap: null, scene: 'bondform', left: 'B:', bond: 'form', right: 'R₂C=CR₂', charge: '', arrow: true }
    ]
  },
  {
    id: 'e2', title: 'E2 Elimination (Concerted Anti-Periplanar)', chapterId: 'u16',
    steps: [
      { stage: 'Single Step (alc. KOH, Δ)', caption: 'Strong base grabs β-H simultaneously as π-bond forms and Br⁻ leaves (anti-periplanar 180°).', maam: 'Alcoholic KOH = Elimination! Teeno bond ek saath chalte hain.', trap: 'Aq. KOH = Substitution; Alc. KOH = Elimination!', scene: 'leave', left: 'HO⁻ / β-H', bond: 'both', right: 'Br⁻', charge: 'δ⁻', arrow: true }
    ]
  },
  {
    id: 'mark-shift', title: 'Markovnikov + Hydride Shift Rearrangement', chapterId: 'u15',
    steps: [
      { stage: 'Step 1 · Protonation', caption: 'π-bond attacks H⁺ giving secondary (2°) carbocation.', maam: 'Alkene ke π-electrons H⁺ ko pakadte hain — pehle 2° carbocation banta hai.', trap: null, scene: 'bondform', left: 'CH₃–CH(CH₃)–C⁺H–CH₃', bond: 'form', right: 'H⁺', charge: '+', arrow: true },
      { stage: 'Step 2 · TRAP! 1,2-Hydride Shift', caption: 'Adjacent H⁻ physically hops to C-2, upgrading unstable 2° C⁺ → stable 3° C⁺!', maam: 'Ruko! Yahan trap hai! Direct product mat banao — pehle H⁻ jump dekho 2° se 3°!', trap: 'Yahan trap hai! Direct product mat banao — pehle 1,2-H⁻ rearrangement dekho!', scene: 'hop', left: '2° C⁺ (H jumps →)', bond: 'both', right: '3° C⁺ (stable!)', charge: '+', arrow: true },
      { stage: 'Step 3 · Br⁻ Capture', caption: 'Br⁻ attacks the rearranged 3° carbocation → major rearranged bromide.', maam: 'Ab Br⁻ stable 3° center pe attack karke major product banata hai.', trap: null, scene: 'bondform', left: 'Br⁻', bond: 'form', right: '3°–Br (Major)', charge: '', arrow: true }
    ]
  },
  {
    id: 'antimark', title: 'Anti-Markovnikov Radical (HBr + Peroxide)', chapterId: 'u15',
    steps: [
      { stage: 'Initiation', caption: 'Peroxide O–O bond homolyses (fish-hook arrows) to R–O•, generating Br• radical.', maam: 'Peroxide sirf HBr ke saath chalta hai — HCl aur HI nahi!', trap: 'HCl and HI + peroxide STAY Markovnikov!', scene: 'leave', left: 'R–O•', bond: 'break', right: 'Br•', charge: '•', arrow: true },
      { stage: 'Propagation (2° Radical)', caption: 'Br• attacks terminal C-1 to form the MORE stable internal 2° carbon radical.', maam: 'Br• terminal carbon par lagta hai taaki stable 2° radical bane.', trap: null, scene: 'bondform', left: 'CH₃–C•H–CH₂Br', bond: 'form', right: 'H–Br', charge: '•', arrow: true }
    ]
  },
  {
    id: 'eas-nit', title: 'EAS Nitration (Benzene → Nitrobenzene)', chapterId: 'u15',
    steps: [
      { stage: 'Step 1 · NO₂⁺ Generation', caption: 'HNO₃ accepts H⁺ from stronger H₂SO₄ (HNO₃ acts as BASE!) → NO₂⁺ + H₂O.', maam: 'Classic trick: nitrating mixture mein HNO₃ base ka kaam karta hai!', trap: 'Electrophile is nitronium ion NO₂⁺.', scene: 'leave', left: 'H₂NO₃⁺', bond: 'break', right: 'NO₂⁺ + H₂O', charge: '+', arrow: true },
      { stage: 'Step 2 · Wheland σ-Complex (RDS)', caption: 'Benzene π-cloud attacks NO₂⁺ temporarily breaking aromaticity.', maam: 'Slow step mein aromatic ring toot-ti hai — arenium ion banta hai.', trap: null, scene: 'eas', left: 'PhH', bond: 'form', right: 'NO₂⁺', charge: '+', arrow: true },
      { stage: 'Step 3 · Fast Deprotonation', caption: 'HSO₄⁻ removes H⁺ restoring stable 6π aromatic nitrobenzene!', maam: 'Fast step — aromaticity wapas aate hi reaction complete!', trap: null, scene: 'leave', left: 'Ph–NO₂', bond: 'break', right: 'H⁺', charge: '', arrow: true }
    ]
  },
  {
    id: 'fc-alk', title: 'Friedel-Crafts Alkylation (AlCl₃)', chapterId: 'u15',
    steps: [
      { stage: 'Step 1 · Carbocation Formation', caption: 'Anhyd. AlCl₃ pulls Cl⁻ off R–Cl generating R⁺ (can rearrange! e.g. n-Pr → i-Pr⁺).', maam: 'AlCl₃ Cl⁻ kheench leta hai — aur dhyan rakho, yahan C⁺ rearrange bhi ho sakta hai!', trap: 'Aniline & –NO₂ rings FAIL Friedel-Crafts completely!', scene: 'hop', left: 'n-Pr⁺ (H⁻ shift)', bond: 'both', right: 'i-Pr⁺ (cumene)', charge: '+', arrow: true },
      { stage: 'Step 2 · EAS & Rearomatise', caption: 'Benzene attacks i-Pr⁺ → isopropylbenzene + HCl↑.', maam: 'Straight chain chahiye to acylation + Clemmensen use karo!', trap: null, scene: 'eas', left: 'PhH', bond: 'form', right: 'i-Pr⁺', charge: '', arrow: true }
    ]
  },
  {
    id: 'alc-dehyd', title: 'Acid Dehydration of Alcohol (H₂SO₄, 443 K)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Protonation of –OH', caption: 'Poor leaving group –OH turns into neutral H₂O leaving group (–OH₂⁺).', maam: 'OH⁻ ganda leaving group hai — isliye pehle acid se H₂O banao!', trap: null, scene: 'bondform', left: 'R–CH₂–CH₂–OH₂⁺', bond: 'form', right: 'H⁺', charge: '+', arrow: true },
      { stage: 'Step 2 · Loss of H₂O & Shift Check', caption: 'H₂O drifts away giving carbocation (rearranges if 2°→3° possible).', maam: 'H₂O aaraam se nikal jaata hai; rearrangement zaroor check karo!', trap: '1,2-hydride/methyl shift gives more stable alkene.', scene: 'leave', left: 'R–CH–CH₂⁺', bond: 'break', right: 'H₂O', charge: '+', arrow: true },
      { stage: 'Step 3 · Lose β-H → Alkene', caption: 'Water removes β-H → Saytzeff alkene major product.', maam: 'Saytzeff rule: zyada substituted alkene major!', trap: null, scene: 'bondform', left: 'Alkene', bond: 'form', right: 'H₃O⁺', charge: '', arrow: true }
    ]
  },
  {
    id: 'aldol', title: 'Aldol Condensation (dil. NaOH, α-H)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Enolate Formation', caption: 'OH⁻ removes acidic α-H from CH₃CHO forming resonance-stabilised ⁻CH₂–CHO.', maam: 'α-H hai tabhi Aldol hoga — warna Cannizzaro bulaana padega!', trap: 'Zero α-H aldehyde → Cannizzaro instead!', scene: 'bondform', left: 'OH⁻', bond: 'form', right: '⁻CH₂–CHO', charge: '−', arrow: true },
      { stage: 'Step 2 · Nucleophilic Addition', caption: 'Enolate attacks 2nd CH₃CHO → β-hydroxyaldehyde (3-hydroxybutanal).', maam: 'Ek enolate doosre carbonyl carbon par C–C bond banata hai.', trap: 'Cross-aldol of 2 different α-H aldehydes yields 4 products!', scene: 'bondform', left: '⁻CH₂–CHO', bond: 'form', right: 'CH₃CHO', charge: 'δ⁻', arrow: true },
      { stage: 'Step 3 · Dehydration (Δ)', caption: 'Loss of H₂O gives conjugated α,β-unsaturated aldehyde (but-2-enal).', maam: 'Conjugation ki stability paani ko bahar nikaal deti hai.', trap: null, scene: 'leave', left: 'But-2-enal', bond: 'break', right: 'H₂O', charge: '', arrow: true }
    ]
  },
  {
    id: 'cannizzaro', title: 'Cannizzaro Reaction (Zero α-H, conc. NaOH)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · OH⁻ Attack', caption: 'OH⁻ adds to HCHO giving tetrahedral alkoxide intermediate.', maam: 'α-H zero hai — isliye OH⁻ seedha carbonyl carbon par attack karta hai.', trap: null, scene: 'bondform', left: 'OH⁻', bond: 'form', right: 'HCHO', charge: '−', arrow: true },
      { stage: 'Step 2 · Hydride (H⁻) Transfer RDS', caption: 'H⁻ jumps directly to 2nd aldehyde → HCOO⁻ + CH₃OH (disproportionation!).', maam: 'Is reaction ka hero hai hydride (H⁻) transfer! Ek oxidise, ek reduce.', trap: 'Cross-Cannizzaro with HCHO always oxidises HCHO to formate!', scene: 'hop', left: 'HCOO⁻ + H⁻', bond: 'both', right: 'CH₃O⁻ → CH₃OH', charge: '−', arrow: true }
    ]
  },
  {
    id: 'reimer', title: 'Reimer-Tiemann Reaction (:CCl₂ Carbene)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Carbene Formation', caption: 'CHCl₃ + OH⁻ loses H⁺ then Cl⁻ → neutral dichlorocarbene (:CCl₂).', maam: 'Yaad rakho! Attacking electrophile neutral dichlorocarbene (:CCl₂) hai!', trap: 'Electrophile is NEUTRAL :CCl₂ (NOT ⁺CHO or ⁺CCl₃)!', scene: 'leave', left: ':CCl₂', bond: 'break', right: 'Cl⁻', charge: '0', arrow: true },
      { stage: 'Step 2 · Ortho Attack & Acidify', caption: 'Phenoxide attacks :CCl₂ → hydrolyse –CHCl₂ → acidify to Salicylaldehyde (o-major).', maam: 'Intramolecular H-bond ki wajah se ortho salicylaldehyde major banta hai!', trap: null, scene: 'eas', left: 'PhO⁻', bond: 'form', right: ':CCl₂', charge: '', arrow: true }
    ]
  },
  {
    id: 'kolbe', title: 'Kolbe-Schmidt (Phenol → Salicylic Acid)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Phenoxide + CO₂', caption: 'NaOH turns phenol into activated phenoxide; Na⁺ chelates CO₂ at ortho position (400 K, 4–7 atm).', maam: 'NaOH ke saath ortho chelation hota hai — salicylic acid (aspirin precursor)!', trap: 'NaOH gives ortho major; KOH enriches para fraction.', scene: 'eas', left: 'PhO⁻Na⁺', bond: 'form', right: 'CO₂', charge: 'δ−', arrow: true }
    ]
  },
  {
    id: 'diazonium', title: 'Diazonium Prep (0–5°C) & Azo Coupling', chapterId: 'u18',
    steps: [
      { stage: 'Step 1 · Ice-Cold Diazotisation', caption: 'Aniline + NaNO₂/HCl (273–278 K) yields benzenediazonium chloride (C₆H₅N₂⁺Cl⁻).', maam: 'Barf zaroori hai (0–5°C)! Garam kiya to N₂ gas udd ke phenol ban jayega!', trap: 'Warming above 5°C decomposes salt → phenol + N₂↑!', scene: 'bondform', left: 'PhNH₂ + NO⁺', bond: 'form', right: 'PhN₂⁺Cl⁻', charge: '+', arrow: true },
      { stage: 'Step 2 · Azo Dye Coupling', caption: 'Mild electrophile PhN₂⁺ attacks para of phenol (pH 9–10, orange) or aniline (pH 4–5, yellow).', maam: 'Phenol = Orange dye; Aniline = Yellow dye — N₂ chipka rehta hai!', trap: 'N₂ does NOT leave in coupling (unlike Sandmeyer)!', scene: 'eas', left: 'PhN₂⁺', bond: 'form', right: 'PhOH (para)', charge: '+', arrow: true }
    ]
  },
  {
    id: 'ester', title: 'Fischer Esterification (Acid-Catalysed)', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Protonate Carbonyl & Add ROH', caption: 'H⁺ activates –COOH; alcohol oxygen attacks carbonyl C (acyl O–H bond breaks from acid!).', maam: 'Yaad rakhna: H₂O mein O acid se jaata hai, alcohol se H jaata hai!', trap: 'Tracer O¹⁸ confirms ester retains alcohol oxygen!', scene: 'bondform', left: 'RCOOH₂⁺', bond: 'form', right: 'R′OH', charge: '+', arrow: true },
      { stage: 'Step 2 · Lose H₂O → Fruity Ester', caption: 'Tetrahedral intermediate loses H₂O giving sweet fruity ester RCOOR′.', maam: 'Fruity smell aa gayi matlab ester ban gaya!', trap: null, scene: 'leave', left: 'RCOOR′', bond: 'break', right: 'H₂O', charge: '', arrow: true }
    ]
  },
  {
    id: 'nu-add', title: 'Nucleophilic Addition to C=O', chapterId: 'u17',
    steps: [
      { stage: 'Step 1 · Polar Carbonyl Attack', caption: 'Nu⁻ (CN⁻/H⁻/RMgX) attacks δ⁺ carbonyl C; π-bond shifts onto δ⁻ oxygen (sp² → sp³).', maam: 'Aldehydes ketones se zyada reactive hain — kam crowding aur zyada δ⁺!', trap: null, scene: 'bondform', left: 'CN⁻', bond: 'form', right: 'R–CH=O', charge: 'δ⁺', arrow: true }
    ]
  },
  {
    id: 'hofmann', title: 'Hofmann Bromamide (Br₂ + NaOH)', chapterId: 'u18',
    steps: [
      { stage: 'Step 1 · 1,2-Shift to Isocyanate', caption: 'Br⁻ departs as R-group migrates from C to N with RETENTION → isocyanate R–N=C=O.', maam: 'Is step mein pura R-group apna configuration bachate hue N pe jump karta hai!', trap: '1 carbon LESS than starting amide; works on benzamide too!', scene: 'hop', left: 'R–CONBr⁻', bond: 'both', right: 'R–N=C=O + Br⁻', charge: '−', arrow: true },
      { stage: 'Step 2 · Hydrolyse → 1° Amine', caption: 'CO₃²⁻ leaves giving pure 1° amine (R–NH₂).', maam: 'Carbonyl gayab, seedha 1° amine taiyaar!', trap: null, scene: 'leave', left: 'R–NH₂', bond: 'break', right: 'Na₂CO₃', charge: '', arrow: true }
    ]
  },
  {
    id: 'lucas-mech', title: 'Lucas / Iodoform / Hinsberg Quick Steps', chapterId: 'u20',
    steps: [
      { stage: 'Lucas (SN1 Turbidity)', caption: '3° R–OH + ZnCl₂/HCl → H₂O leaves immediately → 3° C⁺ → cloudy R–Cl instantly!', maam: 'Lucas test SN1 hai — 3° turant cloudy, 2° paanch minute, 1° no cloud RT pe!', trap: 'Allyl & benzyl 1° also cloud instantly!', scene: 'leave', left: '3° R–OH₂⁺', bond: 'break', right: 'H₂O → R–Cl↓', charge: '+', arrow: true },
      { stage: 'Hinsberg (1° vs 2° vs 3°)', caption: 'PhSO₂Cl + 1° amine keeps 1 acidic N–H → dissolves in aq. NaOH; 2° has 0 N–H → white ppt!', maam: '1° Soluble, 2° Solid ppt, 3° Silent!', trap: 'Never flip 1° (soluble) and 2° (insoluble)!', scene: 'bondform', left: 'PhSO₂–NHR', bond: 'form', right: 'NaOH (soluble)', charge: '−', arrow: true }
    ]
  }
];

/* Animated SVG frame for a single Mechanism Cinema step */
export function renderCinemaFrameSVG(step, speedMult = 1) {
  const dur = (1.6 / Math.max(0.5, speedMult)).toFixed(2);
  const arrowPath = step.scene === 'hop'
    ? 'M 150 62 Q 280 8 408 62'
    : 'M 155 72 Q 280 28 395 72';

  const electronDot = step.arrow ? `
    <g>
      <circle r="5" fill="var(--amber)" opacity="0.95">
        <animateMotion dur="${dur}s" repeatCount="indefinite" path="${arrowPath}"/>
      </circle>
      <circle r="3" fill="#FFFFFF" opacity="0.9">
        <animateMotion dur="${dur}s" repeatCount="indefinite" path="${arrowPath}"/>
      </circle>
    </g>` : '';

  const bondLine = step.bond === 'break'
    ? `<line x1="215" y1="88" x2="345" y2="88" stroke="var(--rose)" stroke-width="2.6" stroke-dasharray="7 5" class="bond-break"/>`
    : step.bond === 'both'
      ? `<line x1="215" y1="84" x2="345" y2="84" stroke="var(--teal)" stroke-width="2.4" class="bond-form"/>
         <line x1="215" y1="92" x2="345" y2="92" stroke="var(--rose)" stroke-width="2.1" stroke-dasharray="6 4" class="bond-break"/>`
      : `<line x1="215" y1="88" x2="345" y2="88" stroke="var(--teal)" stroke-width="2.8" class="bond-form"/>`;

  const sceneTag = step.scene === 'hop' ? '1,2-REARRANGEMENT HOP' : step.scene === 'invert' ? '180° UMBRELLA INVERSION' : step.scene === 'racemic' ? '50% FRONT / 50% BACK (±)' : step.scene === 'leave' ? 'LEAVING GROUP DRIFTS' : 'BOND FORMATION';

  return `<svg viewBox="0 0 560 156" width="560" height="156" role="img" aria-label="${step.stage}">
    <defs>
      <marker id="cin-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)"/>
      </marker>
    </defs>
    <text x="280" y="18" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--muted)">${sceneTag}</text>

    <!-- Left Species -->
    <rect x="24" y="56" width="184" height="62" rx="12" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
    <text x="116" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="13.5" font-weight="700" fill="var(--text)">${step.left}</text>
    ${step.charge ? `<circle cx="198" cy="60" r="12" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.2"/>
    <text x="198" y="64" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--teal)">${step.charge}</text>` : ''}

    <!-- Bond line & Animated Curved Arrow + Glowing Electron Dot -->
    ${bondLine}
    ${step.arrow ? `<path d="${arrowPath}" fill="none" stroke="var(--amber)" stroke-width="2" class="curved-arrow" marker-end="url(#cin-arr)"/>` : ''}
    ${electronDot}

    <!-- Right Species (drifts gently if leaving group) -->
    <g>
      ${step.scene === 'leave' ? `<animateTransform attributeName="transform" type="translate" values="0,0; 18,-6; 0,0" dur="${(parseFloat(dur) * 1.4).toFixed(2)}s" repeatCount="indefinite"/>` : ''}
      <rect x="352" y="56" width="184" height="62" rx="12" fill="var(--surface)" stroke="${step.bond === 'break' ? 'var(--rose)' : 'var(--teal)'}" stroke-width="1.6"/>
      <text x="444" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="13.5" font-weight="700" fill="${step.bond === 'break' ? 'var(--rose)' : 'var(--teal)'}">${step.right}</text>
    </g>

    ${step.trap ? `<rect x="24" y="126" width="512" height="24" rx="8" fill="var(--amber-soft)"/>
    <text x="280" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">TRAP: ${step.trap.length > 68 ? step.trap.slice(0, 67) + '…' : step.trap}</text>` : ''}
  </svg>`;
}

/* Interactive Reaction Coordinate Sync SVG (0..100% slider moves dot AND morphs stage label) */
export function renderReactionCoordSyncSVG(pct = 0, mode = 'sn1') {
  const t = Math.max(0, Math.min(100, pct)) / 100;
  // Approximate SN1 two-peak or SN2 single-peak y(t)
  const x = 66 + t * 468;
  let y;
  let stateText;
  if (mode === 'sn1') {
    const p1 = Math.exp(-Math.pow((t - 0.28) / 0.14, 2)) * 102;
    const mid = Math.exp(-Math.pow((t - 0.50) / 0.11, 2)) * 46;
    const p2 = Math.exp(-Math.pow((t - 0.72) / 0.13, 2)) * 78;
    y = 144 - p1 - p2 + mid * 0.65;
    stateText = t < 0.18 ? 'Reactant: (CH₃)₃C–Br' : t < 0.39 ? 'TS₁ (RDS): C–Br stretching!' : t < 0.60 ? 'Intermediate: Planar 3° C⁺' : t < 0.82 ? 'TS₂: H₂O attacking (50:50)' : 'Product: (±) tert-Butanol';
  } else {
    const peak = Math.exp(-Math.pow((t - 0.5) / 0.2, 2)) * 98;
    y = 146 - peak;
    stateText = t < 0.25 ? 'Reactants: HO⁻ + R–Br' : t < 0.72 ? 'TS‡: [δ⁻HO···C···Brδ⁻] Inversion!' : 'Product: Inverted R–OH + Br⁻';
  }
  const curvePts = [];
  for (let i = 0; i <= 50; i++) {
    const u = i / 50;
    const px = 66 + u * 468;
    let py;
    if (mode === 'sn1') {
      const p1 = Math.exp(-Math.pow((u - 0.28) / 0.14, 2)) * 102;
      const mid = Math.exp(-Math.pow((u - 0.50) / 0.11, 2)) * 46;
      const p2 = Math.exp(-Math.pow((u - 0.72) / 0.13, 2)) * 78;
      py = 144 - p1 - p2 + mid * 0.65;
    } else {
      py = 146 - Math.exp(-Math.pow((u - 0.5) / 0.2, 2)) * 98;
    }
    curvePts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return {
    stateText,
    svg: `<svg viewBox="0 0 600 185" width="600" height="185" role="img" aria-label="Reaction coordinate sync">
      <line x1="50" y1="162" x2="560" y2="162" stroke="var(--border-strong)" stroke-width="1.6"/>
      <line x1="50" y1="18" x2="50" y2="162" stroke="var(--border-strong)" stroke-width="1.6"/>
      <polyline points="${curvePts.join(' ')}" fill="none" stroke="var(--teal)" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="var(--amber)" stroke="#FFFFFF" stroke-width="2"/>
      <line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="162" stroke="var(--amber)" stroke-dasharray="3 3" stroke-width="1.2"/>
      <text x="305" y="18" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="700" fill="var(--teal)">${stateText}</text>
      <text x="305" y="178" text-anchor="middle" font-size="10.5" fill="var(--muted)">Progress: ${Math.round(pct)}%</text>
    </svg>`
  };
}
