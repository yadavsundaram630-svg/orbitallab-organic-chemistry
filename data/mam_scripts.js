/* =====================================================================
   data/mam_scripts.js
   "Strict Desi Ma'am" Hinglish Voice Coach Scripts
   3 Modes: strict (Strict Ma'am / Daant) | didi (Friendly Didi) | silent (Text Bubble)
   Progressive 3-strike escalation — firm, caring classroom mentor, NEVER abusive.
   Supports placeholders: {name}, {reagent}, {substrate}, {trap}, {trick}, {hint1}, {hint2}
   ===================================================================== */

export const MAM_SCRIPTS = {
  strict: {
    strike1: [
      'Arre beta, ruko! Jaldi mein tukka maar diya kya? {reagent} ko dhyan se dekho — Hint 1 padho aur phir try karo!',
      'Oye topper, break maaro! Blind guess nahi chalega. {substrate} aur {reagent} ka relation socho — Hint dekho!',
      'Beta, ek second! Ye careless slip hai. Reaction ka type pehchano ({reagent}), phir option click karo!'
    ],
    strike2: [
      'Phir wahi galti beta? Kitni baar class mein bol chuki hun ki ye {trap} ka classic trap hai! Copy-pen uthao, Hint 2 dhyan se suno...',
      'Beta, hadd ho gayi! Doosri baar galat? NCERT line yaad karo — {trap}. Chalo ab dhyaan se dekho!',
      'Ruko ruko! Dimaag kahan ghoom raha hai? {reagent} dekh ke bhi {trap} bhool gaye? Ab Hint 2 suno aur sudhaaro!'
    ],
    strike3: [
      'Bas karo guessing beta, aankhein khol ke padho! Teen baar ek hi cheez galat? Chalo 20 second shaanti se meri baat suno...',
      'Copy-pen neeche rakho aur seedhe screen dekho beta! Aaj ye concept pakka lock kar ke hi aage badhenge — suno step by step...'
    ],
    praise: [
      'Shabaash beta! Ye hui na topper wali baat — ab is exception ko hamesha lock rakhna!',
      'Bahut badhiya! Ekdum sahi pakda {reagent} ka kaam. Isi focus se NEET phodna hai!',
      'Wah beta wah! Concept crystal clear lag raha hai — aage badho!'
    ],
    feynmanGood: 'Arre waah, bilkul teacher ki tarah samjhaya! Ye keywords ekdum spot-on hain — concept pakka locked hai!',
    feynmanPartial: 'Accha try hai beta, aadha sahi tha — par ye main NCERT keyword miss ho gaya: {missed}. Ek baar bol ke lock kar lo!',
    feynmanWeak: 'Nahi beta, sirf ratta nahi chalega! Asli "WHY" bolna zaroori hai. Missed points: {missed}.'
  },
  didi: {
    strike1: [
      'Hey, koi baat nahi! Ek chhota sa slip hua hai. {reagent} ko ek baar aur dekh lo — Hint 1 help karega!',
      'Almost there! Jaldi mat karo — {substrate} par {reagent} kya attack karega, soch ke dubara try karo.'
    ],
    strike2: [
      'Chalo saath mein pakadte hain! Ye tricky exception hai: {trap}. Hint 2 dekho, is baar pakka sahi hoga!',
      'Deep breath! Is jagah sab students confuse hote hain. Hint 2 padh ke fresh try maro.'
    ],
    strike3: [
      'Bilkul tension mat lo! Chalo araam se 20 second mein isko easy tareeke se samajh lete hain...',
      'It happens! Aaj ye concept aise clear hoga ki exam mein kabhi nahi bhoologe.'
    ],
    praise: [
      'Awesome! Ekdum correct answer — full confidence ke saath aage badho!',
      'Superb! Tumne trap avoid karke bilkul sahi product choose kiya.'
    ],
    feynmanGood: 'Lovely explanation! Tumne core mechanism aur keywords bilkul sahi pakde.',
    feynmanPartial: 'Good attempt! Almost complete, bas ye add kar dena: {missed}.',
    feynmanWeak: 'Koi nahi, chalo ek baar key logic revise karte hain: {missed}.'
  }
};

/* 3-Angle Re-Explain Engine ([Ma'am, Phir Se Samjhao (R)]) */
export function buildReExplainAngles(card) {
  if (!card) {
    return [
      { angle: '1 · Desi Real-Life Story', text: 'Socho reaction ek shaadi-hall ki tarah hai: jo zyada stable aur shaant hai (weak base / stable ion), wahi aaraam se nikal jaata hai ya ban jaata hai!' },
      { angle: '2 · Electron-Flow Rule', text: 'Hamesha arrow δ− (electron-rich Nucleophile / π-bond) se δ+ (electron-poor Electrophile / C⁺) ki taraf jaata hai!' },
      { angle: '3 · 5-Second Shortcut', text: 'Option click karne se pehle 3 checks: (1) Phase/Solvent, (2) Rearrangement allowed?, (3) NCERT Exception/Trap!' }
    ];
  }
  const trapPart = card.trap ? ` Trap alert: ${card.trap}` : ' Check conditions strictly above/below the arrow!';
  return [
    {
      angle: '1 · Desi Real-Life Story',
      text: `Socho ${stripTags(card.substrate)} ko apne dost ${stripTags(card.reagent)} ka call aaya! Dono milkar ${stripTags(card.product)} bana lete hain — bas condition yaad rakhna: ${stripTags(card.condition || card.type)}. Trick: ${stripTags(card.trick || '')}`
    },
    {
      angle: '2 · Visual Electron-Flow Rule',
      text: `Mechanism dekho beta: ${stripTags(card.mechanism)}`
    },
    {
      angle: '3 · 5-Second Exam Shortcut + Trap',
      text: `Bawaal Trick: ${stripTags(card.trick || card.hint2)}.${stripTags(trapPart)}`
    }
  ];
}

/* Feynman "Teacher Ban Jao" Keyword Evaluator */
export const FEYNMAN_PROMPTS = [
  {
    id: 'fey-haloarene',
    topic: 'Why are haloarenes (like chlorobenzene) unreactive toward SN1/SN2?',
    keywords: ['resonance', 'partial double', 'sp2', 'repulsion', 'unstable', 'phenyl', '623'],
    modelAnswer: 'Lone pair resonance gives C–Cl partial double-bond character; sp² carbon holds Cl tightly; phenyl cation is unstable; electron-rich ring repels nucleophiles (needs 623 K, 300 atm).'
  },
  {
    id: 'fey-peroxide',
    topic: 'Why does anti-Markovnikov peroxide effect work ONLY with HBr (not HCl or HI)?',
    keywords: ['exothermic', 'endothermic', 'bond', 'radical', 'propagation', 'hcl', 'hi'],
    modelAnswer: 'Both free-radical propagation steps are exothermic ONLY for HBr. H–Cl bond cleavage is endothermic for HCl; addition of iodine radical to alkene is endothermic for HI.'
  },
  {
    id: 'fey-aniline',
    topic: 'Why does direct nitration of aniline give 47% m-nitroaniline?',
    keywords: ['anilinium', 'protonat', 'nh3', 'meta', 'deactivat', 'acid'],
    modelAnswer: 'In strongly acidic HNO₃ + H₂SO₄, aniline gets protonated to the anilinium ion (–NH₃⁺), which is strongly deactivating and meta-directing.'
  },
  {
    id: 'fey-leaving',
    topic: 'Why is H₂O a far better leaving group than OH⁻, and I⁻ better than F⁻?',
    keywords: ['weak base', 'conjugate acid', 'strong acid', 'stable', 'hi', 'hf', 'h3o'],
    modelAnswer: 'Better leaving group = weaker base = stronger conjugate acid! Conjugate acid HI (pKₐ −10) >> HF (3.2), so I⁻ leaves easily; H₃O⁺ >> H₂O, so neutral H₂O leaves way faster than OH⁻.'
  },
  {
    id: 'fey-glucose',
    topic: 'Why does glucose pentaacetate NOT react with hydroxylamine (NH₂OH)?',
    keywords: ['cyclic', 'hemiacetal', 'free', 'cho', 'aldehyde', 'ring', 'open'],
    modelAnswer: 'Acetylation locks the C-1 hemiacetal –OH group so the ring cannot open to regenerate a free –CHO group needed to react with NH₂OH.'
  },
  {
    id: 'fey-fehling',
    topic: 'Why does benzaldehyde give positive Tollens’ test yet negative Fehling’s test?',
    keywords: ['aromatic', 'mild', 'weak', 'oxid', 'cu2o', 'cupric', 'tollens'],
    modelAnswer: 'Fehling’s solution is a weaker oxidising agent than Tollens’ and fails to oxidise aromatic aldehydes (resonance lowers reactivity), so no brick-red Cu₂O ppt forms.'
  }
];

export function evaluateFeynmanAnswer(userText, promptObj) {
  const lower = String(userText || '').toLowerCase();
  const nailed = [];
  const missed = [];
  for (const kw of promptObj.keywords) {
    if (lower.includes(kw)) nailed.push(kw);
    else missed.push(kw);
  }
  const ratio = nailed.length / Math.max(1, promptObj.keywords.length);
  return {
    nailed,
    missed,
    scorePct: Math.round(ratio * 100),
    verdict: ratio >= 0.5 ? 'good' : ratio >= 0.25 ? 'partial' : 'weak'
  };
}

function stripTags(s) {
  return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}
