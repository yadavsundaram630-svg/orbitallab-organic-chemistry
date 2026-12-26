/* =====================================================================
   data/mam_scripts.js
   Dual-Script "Strict Desi Ma'am" Hinglish Voice Coach Scripts
   Every script separates:
     - displayText: natural Roman Hinglish (shown in calm live bubble)
     - speakDevanagari: Devanagari Hindi + spelled-out English chem terms (hi-IN TTS)
     - speakEnIN: clean Indian English fallback (en-IN TTS)
   3 Modes: strict (Strict Ma'am / Daant) | didi (Friendly Didi) | silent
   ===================================================================== */

export const MAM_SCRIPTS = {
  strict: {
    strike1: [
      {
        displayText: 'Arre beta, ruko! Jaldi mein tukka maar diya kya? {reagent} ko dhyan se dekho — Hint 1 padho aur phir try karo!',
        speakDevanagari: 'अरे बेटा, रुको! जल्दी में तुक्का मार दिया क्या? {reagent} को ध्यान से देखो. पहले hint 1 पढ़ो, फिर try करो.',
        speakEnIN: 'Wait beta, stop! Did you guess in a hurry? Look carefully at {reagent}. Read hint 1 first, then try again.'
      },
      {
        displayText: 'Oye topper, break maaro! Blind guess nahi chalega. {substrate} aur {reagent} ka relation socho — Hint dekho!',
        speakDevanagari: 'ओये topper, brake मारो! blind guess नहीं चलेगा. {substrate} और {reagent} का relation सोचो, hint देखो.',
        speakEnIN: 'Slow down topper! No blind guessing. Think about how {substrate} reacts with {reagent}. Check the hint.'
      },
      {
        displayText: 'Beta, ek second! Ye careless slip hai. Reaction ka type pehchano ({reagent}), phir option click karo!',
        speakDevanagari: 'बेटा, एक second! ये careless slip है. {reagent} से reaction का type पहचानो, फिर option click करो.',
        speakEnIN: 'Hold on beta! That looks like a careless slip. Identify the reaction type with {reagent}, then choose again.'
      }
    ],
    strike2: [
      {
        displayText: 'Phir wahi galti beta? Kitni baar class mein bol chuki hun ki ye {trap} ka classic trap hai! Copy-pen uthao, Hint 2 dhyan se suno...',
        speakDevanagari: 'फिर वही गलती बेटा? कितनी बार class में बोल चुकी हूँ, कि ये {trap} का classic trap है! copy pen उठाओ, hint 2 ध्यान से सुनो.',
        speakEnIN: 'Same mistake again beta? Remember, this is a classic trap: {trap}. Pick up your pen and listen carefully to hint 2.'
      },
      {
        displayText: 'Beta, hadd ho gayi! Doosri baar galat? Yaad karo — {trap}. Chalo ab dhyan se dekho!',
        speakDevanagari: 'बेटा, हद हो गई! दूसरी बार गलत? याद करो, {trap}. चलो अब ध्यान से देखो.',
        speakEnIN: 'Second wrong try beta! Remember this key rule: {trap}. Take a breath and look carefully.'
      },
      {
        displayText: 'Ruko ruko! Dimaag kahan ghoom raha hai? {reagent} dekh ke bhi {trap} bhool gaye? Ab Hint 2 suno aur sudhaaro!',
        speakDevanagari: 'रुको रुको! दिमाग कहाँ घूम रहा है? {reagent} देखकर भी {trap} भूल गए? अब hint 2 सुनो और सुधारो.',
        speakEnIN: 'Wait wait! Even after seeing {reagent}, you missed {trap}. Listen to hint 2 and fix it.'
      }
    ],
    strike3: [
      {
        displayText: 'Bas karo guessing beta, aankhein khol ke padho! Teen baar ek hi cheez galat? Chalo 20 second shaanti se meri baat suno...',
        speakDevanagari: 'बस करो guessing बेटा, आँखें खोल के पढ़ो! तीन बार एक ही चीज़ गलत? चलो, 20 second शांति से मेरी बात सुनो.',
        speakEnIN: 'Stop guessing beta, focus! Three wrong tries on the same concept? Let us spend 20 calm seconds walking through this step by step.'
      },
      {
        displayText: 'Copy-pen neeche rakho aur seedhe screen dekho beta! Chalo 20 second mein ye concept pakka lock karte hain...',
        speakDevanagari: 'copy pen नीचे रखो, और सीधे screen देखो बेटा! चलो 20 second में ये concept पक्का lock करते हैं.',
        speakEnIN: 'Put your pen down and look closely beta. Let us lock this concept clearly in 20 seconds.'
      }
    ],
    praise: [
      {
        displayText: 'Shabaash beta! Ye hui na topper wali baat — ab is exception ko hamesha lock rakhna!',
        speakDevanagari: 'शाबाश बेटा! ये हुई ना topper वाली बात. अब इस exception को हमेशा lock रखना.',
        speakEnIN: 'Well done beta! That is topper level thinking. Keep this rule locked in your memory.'
      },
      {
        displayText: 'Bahut badhiya! Ekdum sahi pakda {reagent} ka kaam. Isi focus se NEET phodna hai!',
        speakDevanagari: 'बहुत बढ़िया! एकदम सही पकड़ा {reagent} का काम. इसी focus से exam फोड़ना है.',
        speakEnIN: 'Excellent! You nailed the role of {reagent}. Keep this exact focus.'
      },
      {
        displayText: 'Wah beta wah! Concept crystal clear lag raha hai — aage badho!',
        speakDevanagari: 'वाह बेटा वाह! concept crystal clear लग रहा है. आगे बढ़ो.',
        speakEnIN: 'Awesome work beta! Your concept is crystal clear. Move ahead.'
      }
    ],
    feynmanGood: {
      displayText: 'Arre waah, bilkul teacher ki tarah samjhaya! Ye keywords ekdum spot-on hain — concept pakka locked hai!',
      speakDevanagari: 'अरे वाह, बिल्कुल teacher की तरह समझाया! ये keywords एकदम spot on हैं, concept पक्का lock हो गया.',
      speakEnIN: 'Wonderful explanation! You explained it like a teacher and hit all the key concepts.'
    },
    feynmanPartial: {
      displayText: 'Accha try hai beta, aadha sahi tha — par ye main keyword miss ho gaya: {missed}. Ek baar bol ke lock kar lo!',
      speakDevanagari: 'अच्छा try है बेटा, आधा सही था. पर ये main keyword miss हो गया, {missed}. एक बार बोलकर lock कर लो.',
      speakEnIN: 'Good attempt beta! You got part of it right, just add these missing points: {missed}.'
    },
    feynmanWeak: {
      displayText: 'Nahi beta, sirf ratta nahi chalega! Asli "WHY" bolna zaroori hai. Missed points: {missed}.',
      speakDevanagari: 'नहीं बेटा, सिर्फ रट्टा नहीं चलेगा! असली reason बोलना ज़रूरी है. missed points हैं, {missed}.',
      speakEnIN: 'No beta, memorising alone will not work. You need to explain the real reason. Missing points: {missed}.'
    }
  },
  didi: {
    strike1: [
      {
        displayText: 'Hey, koi baat nahi! Ek chhota sa slip hua hai. {reagent} ko ek baar aur dekh lo — Hint 1 help karega!',
        speakDevanagari: 'कोई बात नहीं! एक छोटा सा slip हुआ है. {reagent} को एक बार और देख लो, hint 1 help करेगा.',
        speakEnIN: 'No worries! Just a small slip. Look at {reagent} once more — hint 1 will help.'
      },
      {
        displayText: 'Almost there! Jaldi mat karo — {substrate} par {reagent} kya attack karega, soch ke dubara try karo.',
        speakDevanagari: 'लगभग सही थे! जल्दी मत करो. {substrate} पर {reagent} कैसे react करेगा, सोच के दोबारा try करो.',
        speakEnIN: 'Almost there! Take your time and think about how {reagent} reacts with {substrate}.'
      }
    ],
    strike2: [
      {
        displayText: 'Chalo saath mein pakadte hain! Ye tricky exception hai: {trap}. Hint 2 dekho, is baar pakka sahi hoga!',
        speakDevanagari: 'चलो साथ में पकड़ते हैं! ये tricky exception है, {trap}. hint 2 देखो, इस बार पक्का सही होगा.',
        speakEnIN: 'Let us catch this together! Watch this tricky exception: {trap}. Check hint 2.'
      }
    ],
    strike3: [
      {
        displayText: 'Bilkul tension mat lo! Chalo 20 second mein aaraam se samajh lete hain...',
        speakDevanagari: 'बिल्कुल tension मत लो! चलो 20 second में आराम से समझ लेते हैं.',
        speakEnIN: 'Do not worry at all! Let us walk through this calmly in 20 seconds.'
      }
    ],
    praise: [
      {
        displayText: 'Awesome! Ekdum correct answer — full confidence ke saath aage badho!',
        speakDevanagari: 'बहुत अच्छा! एकदम सही जवाब. पूरे confidence के साथ आगे बढ़ो.',
        speakEnIN: 'Awesome job! Completely correct. Keep moving with confidence.'
      }
    ],
    feynmanGood: {
      displayText: 'Lovely explanation! Tumne core mechanism aur keywords bilkul sahi pakde.',
      speakDevanagari: 'बहुत प्यारा explanation! तुमने main mechanism और keywords बिल्कुल सही पकड़े.',
      speakEnIN: 'Lovely explanation! You nailed the core mechanism and keywords.'
    },
    feynmanPartial: {
      displayText: 'Good attempt! Almost complete, bas ye add kar dena: {missed}.',
      speakDevanagari: 'अच्छा attempt है! बस ये points add कर देना, {missed}.',
      speakEnIN: 'Good attempt! Just add these points: {missed}.'
    },
    feynmanWeak: {
      displayText: 'Koi nahi, chalo ek baar key logic revise karte hain: {missed}.',
      speakDevanagari: 'कोई बात नहीं, चलो एक बार main logic revise करते हैं, {missed}.',
      speakEnIN: 'No problem, let us revise the key logic: {missed}.'
    }
  }
};

/* 3-Angle Re-Explain Engine ([Ma'am, Phir Se Samjhao (R)]) */
export function buildReExplainAngles(card) {
  if (!card) {
    return [
      {
        angle: '1 · Desi Real-Life Story',
        text: 'Socho reaction ek shaadi-hall ki tarah hai: jo zyada stable aur shaant hai (weak base / stable ion), wahi aaraam se nikal jaata hai ya ban jaata hai!',
        speakDevanagari: 'सोचो reaction एक शादी hall की तरह है. जो ज़्यादा stable और शांत होता है, वही आराम से निकल जाता है या बन जाता है.',
        speakEnIN: 'Think of a reaction like a calm exit: whichever ion or molecule is most stable leaves or forms most easily.'
      },
      {
        angle: '2 · Electron-Flow Rule',
        text: 'Hamesha arrow δ− (electron-rich nucleophile / π-bond) se δ+ (electron-poor electrophile / C⁺) ki taraf jaata hai!',
        speakDevanagari: 'हमेशा arrow partial negative, मतलब electron rich side से, partial positive, मतलब electron poor side की तरफ जाता है.',
        speakEnIN: 'Always push the curved arrow from the electron-rich nucleophile or pi bond toward the electron-poor electrophile.'
      },
      {
        angle: '3 · 5-Second Shortcut',
        text: 'Option click karne se pehle 3 checks: (1) Phase/Solvent, (2) Rearrangement allowed?, (3) Exception/Trap!',
        speakDevanagari: 'option click करने से पहले तीन checks करो. पहला solvent या phase. दूसरा rearrangement. तीसरा exception trap.',
        speakEnIN: 'Before clicking an option check three things: solvent or phase, rearrangement possibility, and any exception trap.'
      }
    ];
  }
  const sub = stripTags(card.substrate);
  const reag = stripTags(card.reagent);
  const prod = stripTags(card.product);
  const cond = stripTags(card.condition || card.type);
  const trick = stripTags(card.trick || card.hint2);
  const trap = card.trap ? stripTags(card.trap) : 'Check conditions strictly above and below the arrow.';
  return [
    {
      angle: '1 · Desi Real-Life Story',
      text: `Socho ${sub} ko apne dost ${reag} ka call aaya! Dono milkar ${prod} bana lete hain — bas condition yaad rakhna: ${cond}.`,
      speakDevanagari: `सोचो, ${sub} को अपने दोस्त ${reag} का call आया! दोनों मिलकर ${prod} बना लेते हैं. बस ये condition याद रखना, ${cond}.`,
      speakEnIN: `Imagine ${sub} teaming up with ${reag} to give ${prod}. Just keep the key condition in mind: ${cond}.`
    },
    {
      angle: '2 · Visual Electron-Flow Rule',
      text: `Mechanism dekho beta: ${stripTags(card.mechanism)}`,
      speakDevanagari: `mechanism ध्यान से समझो बेटा. ${stripTags(card.mechanism)}`,
      speakEnIN: `Watch the electron flow carefully: ${stripTags(card.mechanism)}`
    },
    {
      angle: '3 · 5-Second Exam Shortcut + Trap',
      text: `Bawaal Trick: ${trick}. Trap alert: ${trap}`,
      speakDevanagari: `अब 5 second का shortcut सुनो. ${trick}. और trap alert है, ${trap}`,
      speakEnIN: `Here is the 5-second shortcut: ${trick}. Watch out for the trap: ${trap}`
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
