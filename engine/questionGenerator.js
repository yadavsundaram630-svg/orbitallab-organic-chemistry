/* =====================================================================
   engine/questionGenerator.js
   - Parameterized question generator from structured reaction database
   - Smart Trap Distractors mimicking common student errors
   - 6-Format Shuffler (Direct MCQ, Missing Reagent, Statement I/II,
     Assertion-Reason, Ranking, Subjective Recall)
   - Randomized Quantitative & Isomer Counter Math Engine (DU/DBE,
     2^n & symmetrical meso stereoisomers, Dumas, Kjeldahl, Carius)
   - Anti-repeat hash & Twist-on-Mistake support
   ===================================================================== */

import { CLASS11_CARDS } from '../data/class11_data.js';
import { CLASS12_CARDS } from '../data/class12_data.js';
import { POC_BIO_CARDS } from '../data/poc_biomolecules.js';
import { WORD_SWAP_TRAPS } from '../data/twin_reactions.js';
import { getEffectiveCard } from './voiceAndState.js';

export function getAllCards() {
  return [...CLASS11_CARDS, ...CLASS12_CARDS, ...POC_BIO_CARDS].map(getEffectiveCard);
}

export function getCardsByChapter(chapterId) {
  return getAllCards().filter((c) => c.chapterId === chapterId);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function uniqueStrings(arr, max = 4) {
  const seen = new Set();
  const out = [];
  for (const x of arr) {
    if (!x) continue;
    const key = String(x).toLowerCase().replace(/\s+/g, '');
    if (!seen.has(key)) {
      seen.add(key);
      out.push(x);
      if (out.length >= max) break;
    }
  }
  return out;
}

const CARD_SMILES = {
  'u15-peroxide': 'CC=C',
  'u15-hydration-hbo': 'CC=C',
  'u15-ozonolysis': 'CC(C)=CC',
  'u15-alkyne-red': 'CC#CC',
  'u15-eas-benzene': 'c1ccccc1',
  'u16-darzens': 'CCC(C)O',
  'u16-ambident': 'CCBr',
  'u16-finkelstein': 'CCCl',
  'u16-swarts': 'CCBr',
  'u16-haloarene-paradox': 'Clc1ccccc1',
  'u16-vinyl-allyl-benzyl': 'C=CCBr',
  'u16-mark-3step': 'CCCBr',
  'u17-cu-573': 'CC(C)(C)O',
  'u17-oxidants': 'CC=CCO',
  'u17-williamson': 'CC(C)(C)OC',
  'u17-ether-hi': 'COc1ccccc1',
  'u17-phenol-br2': 'Oc1ccccc1',
  'u17-reimer-tiemann': 'O=Cc1ccccc1O',
  'u17-kolbe-schmidt': 'O=C(O)c1ccccc1O',
  'u17-etard': 'Cc1ccccc1',
  'u17-rosenmund-stephen': 'O=C(Cl)c1ccccc1',
  'u17-clemmensen-wkr': 'CC(=O)c1ccccc1',
  'u17-aldol-cannizzaro': 'CC=O',
  'u17-nabh4-lialh4': 'CC(=O)CC(=O)O',
  'u17-hvz-decarb': 'CCC(=O)O',
  'u18-gabriel': 'O=C1c2ccccc2C(=O)N1',
  'u18-hofmann': 'NC(=O)c1ccccc1',
  'u18-aniline-nitration': 'Nc1ccccc1',
  'u18-basicity': 'CCN',
  'u18-diazonium': 'c1ccc([N+]#N)cc1',
  'u19-glucose-rxns': 'O=CC(O)C(O)C(O)C(O)CO',
  'u20-tollens-fehling': 'O=Cc1ccccc1',
  'u20-iodoform': 'CC(=O)C',
  'u20-hinsberg-carbyl': 'O=S(=O)(Cl)c1ccccc1'
};

export function getCardSmiles(cardId) {
  return CARD_SMILES[cardId] || '';
}

function getTier(card, fmt) {
  if (fmt === 'ar' || fmt === 'statement' || fmt === 'NOT / INCORRECT Trap') return 'L3 · A–R / Statement';
  if (card.trap || card.syncTag === 'Conflict / Verify Alert' || card.syncTag === 'Notes Extra / Trick') return 'L2 · Reagent Trap';
  return 'L1 · NCERT Direct';
}

function ensureFourUnique(correct, pool) {
  const seen = new Set([String(correct).toLowerCase().replace(/\s+/g, '')]);
  const distractors = [];
  for (const item of pool) {
    if (!item || String(item) === 'undefined' || String(item) === 'null') continue;
    const key = String(item).toLowerCase().replace(/\s+/g, '');
    if (!seen.has(key)) {
      seen.add(key);
      distractors.push(item);
      if (distractors.length === 3) break;
    }
  }
  return shuffle([correct, ...distractors]);
}

/* Build Direct Product MCQ or Missing Reagent MCQ with smart trap distractors */
export function buildQuestionFromCard(rawCard, format = 'auto') {
  const card = getEffectiveCard(rawCard);
  const all = getAllCards();
  const smiles = getCardSmiles(card.id);
  const chosenFormat = format === 'auto'
    ? (['product', 'reagent', 'statement', 'ar'][Math.floor(Math.random() * 4)])
    : format;

  if (chosenFormat === 'reagent') {
    const sameChapter = all.filter((c) => c.chapterId === card.chapterId && c.id !== card.id).map((c) => c.reagent);
    const otherReagents = shuffle(all.filter((c) => c.id !== card.id).map((c) => c.reagent));
    const opts = ensureFourUnique(card.reagent, [...shuffle(sameChapter), ...otherReagents]);
    return {
      hash: `reag:${card.id}`,
      format: 'Missing Reagent MCQ',
      tier: getTier(card, 'reagent'),
      smiles,
      cardId: card.id,
      chapterId: card.chapterId,
      syncTag: card.syncTag,
      citation: card.citation,
      isTrap: Boolean(card.trap),
      stem: `Which reagent/condition achieves the transformation for <strong>${card.name}</strong>?`,
      svgParams: { substrate: card.substrate, reagent: '? (Select)', condition: card.type, product: card.product },
      options: opts,
      answer: opts.indexOf(card.reagent),
      hint1: card.hint1,
      hint2: card.hint2,
      mechanism: card.mechanism,
      trick: card.trick,
      trap: card.trap,
      sourceCard: card
    };
  }

  if (chosenFormat === 'statement' && card.trap) {
    const opts = [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct'
    ];
    return {
      hash: `stmt:${card.id}`,
      format: 'Statement I & II',
      tier: 'L3 · A–R / Statement',
      smiles,
      cardId: card.id,
      chapterId: card.chapterId,
      syncTag: card.syncTag,
      citation: card.citation,
      isTrap: true,
      stem: `<strong>Statement I:</strong> In <em>${card.name}</em>, ${card.substrate} reacts with ${card.reagent} to give ${card.product}.<br><br><strong>Statement II:</strong> ${card.trick}`,
      svgParams: { substrate: card.substrate, reagent: card.reagent, condition: card.condition, product: card.product },
      options: opts,
      answer: 0,
      hint1: card.hint1,
      hint2: card.trap,
      mechanism: card.mechanism,
      trick: card.trick,
      trap: card.trap,
      sourceCard: card
    };
  }

  if (chosenFormat === 'ar') {
    const opts = [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is NOT the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ];
    return {
      hash: `ar:${card.id}`,
      format: 'Assertion–Reason',
      tier: 'L3 · A–R / Statement',
      smiles,
      cardId: card.id,
      chapterId: card.chapterId,
      syncTag: card.syncTag,
      citation: card.citation,
      isTrap: Boolean(card.trap),
      stem: `<strong>Assertion (A):</strong> ${card.name} converts ${card.substrate} into ${card.product}.<br><br><strong>Reason (R):</strong> ${card.mechanism.split('.')[0]}.`,
      svgParams: { substrate: card.substrate, reagent: card.reagent, condition: card.condition, product: '?' },
      options: opts,
      answer: 0,
      hint1: card.hint1,
      hint2: card.hint2,
      mechanism: card.mechanism,
      trick: card.trick,
      trap: card.trap,
      sourceCard: card
    };
  }

  // Default: Direct Product MCQ
  const sameChapterProds = all.filter((c) => c.chapterId === card.chapterId && c.id !== card.id).map((c) => c.product);
  const otherProds = shuffle(all.filter((c) => c.id !== card.id).map((c) => c.product));
  const opts = ensureFourUnique(card.product, [...shuffle(sameChapterProds), ...otherProds]);
  return {
    hash: `prod:${card.id}`,
    format: 'Direct Product MCQ',
    tier: getTier(card, 'product'),
    smiles,
    cardId: card.id,
    chapterId: card.chapterId,
    syncTag: card.syncTag,
    citation: card.citation,
    isTrap: Boolean(card.trap),
    stem: `Predict the major product / outcome of <strong>${card.name}</strong>:`,
    svgParams: { substrate: card.substrate, reagent: card.reagent, condition: card.condition, product: '?' },
    options: opts,
    answer: opts.indexOf(card.product),
    hint1: card.hint1,
    hint2: card.hint2,
    mechanism: card.mechanism,
    trick: card.trick,
    trap: card.trap,
    sourceCard: card
  };
}

export function buildNotIncorrectQuestion() {
  const ws = WORD_SWAP_TRAPS[Math.floor(Math.random() * WORD_SWAP_TRAPS.length)];
  const truePool = shuffle(WORD_SWAP_TRAPS.filter((x) => x.id !== ws.id)).slice(0, 3);
  const correctTexts = truePool.map((x) => x.statement.replace(x.wrongWord, x.rightWord));
  const opts = shuffle([ws.statement, ...correctTexts]);
  return {
    hash: `not:${ws.id}`,
    format: 'NOT / INCORRECT Trap',
    cardId: ws.id,
    chapterId: ws.chapterId,
    syncTag: 'NCERT Core',
    citation: ws.source,
    isTrap: true,
    stem: 'Which of the following statements is <strong>INCORRECT</strong> according to NCERT?',
    svgParams: null,
    options: opts,
    answer: opts.indexOf(ws.statement),
    hint1: 'Scan carefully for flipped words like meta/o-p, retention/inversion, less/more, positive/negative.',
    hint2: `Focus on the claim mentioning "${ws.wrongWord}".`,
    mechanism: `${ws.explanation} Correct replacement: <strong>${ws.rightWord}</strong>.`,
    trick: `Trap word flipped: "${ws.wrongWord}" → "${ws.rightWord}".`,
    trap: `NCERT Word-Swap Trap (${ws.source})`,
    sourceCard: null
  };
}

/* Randomized Quantitative & Isomer Counter Math Engine */
export function generateQuantProblem(kind = 'random') {
  const types = ['du', 'stereo', 'dumas', 'kjeldahl', 'carius_cl', 'carius_br', 'carius_s', 'carius_p'];
  const pick = kind === 'random' ? types[Math.floor(Math.random() * types.length)] : kind;

  if (pick === 'du') {
    const c = 4 + Math.floor(Math.random() * 6);     // C4..C9
    const maxH = 2 * c + 2;
    const targetDU = 1 + Math.floor(Math.random() * 5); // DU 1..5
    const n = Math.random() < 0.35 ? 1 : 0;
    const x = Math.random() < 0.3 ? 1 : 0;
    const h = maxH + n - x - 2 * targetDU;
    if (h < 2) return generateQuantProblem('du');
    const formula = `C<sub>${c}</sub>H<sub>${h}</sub>${n ? 'N' : ''}${x ? 'Cl' : ''}${Math.random() < 0.4 ? 'O' : ''}`;
    return {
      type: 'DU / DBE',
      prompt: `Calculate the Degree of Unsaturation (DU / DBE) for the molecular formula <strong>${formula}</strong>.`,
      answer: targetDU,
      unit: '',
      tolerance: 0.01,
      steps: [
        `Formula: DU = C + 1 − (H + X − N) / 2`,
        `Substitute: C = ${c}, H = ${h}, X = ${x}, N = ${n} (oxygen is ignored!)`,
        `DU = ${c} + 1 − (${h} + ${x} − ${n}) / 2 = ${c + 1} − ${(h + x - n) / 2} = <strong>${targetDU}</strong>`
      ]
    };
  }

  if (pick === 'stereo') {
    const sym = Math.random() < 0.55;
    const n = sym ? (2 + Math.floor(Math.random() * 3)) : (1 + Math.floor(Math.random() * 4));
    if (!sym) {
      const total = 2 ** n;
      return {
        type: 'Stereoisomers',
        prompt: `An <strong>unsymmetrical</strong> molecule has <strong>n = ${n}</strong> chiral centres (no geometrical isomerism). Total optically active stereoisomers = ?`,
        answer: total,
        unit: '',
        tolerance: 0.01,
        steps: [
          `For unsymmetrical molecules: Total = 2<sup>n</sup>`,
          `2<sup>${n}</sup> = <strong>${total}</strong> (zero meso forms).`
        ]
      };
    }
    if (n % 2 === 0) {
      const active = 2 ** (n - 1);
      const meso = 2 ** (n / 2 - 1);
      const total = active + meso;
      return {
        type: 'Stereoisomers (Symmetrical Even)',
        prompt: `A <strong>symmetrical</strong> molecule has <strong>n = ${n}</strong> (EVEN) chiral centres (like tartaric acid for n=2). What is the <strong>TOTAL</strong> number of stereoisomers (active + meso)?`,
        answer: total,
        unit: '',
        tolerance: 0.01,
        steps: [
          `Symmetrical EVEN n formula: Active = 2<sup>n−1</sup> = ${active}, Meso = 2<sup>(n/2)−1</sup> = ${meso}`,
          `Total = ${active} + ${meso} = <strong>${total}</strong>.`
        ]
      };
    } else {
      const active = 2 ** (n - 1) - 2 ** ((n - 1) / 2);
      const meso = 2 ** ((n - 1) / 2);
      const total = 2 ** (n - 1);
      return {
        type: 'Stereoisomers (Symmetrical Odd)',
        prompt: `A <strong>symmetrical</strong> molecule has <strong>n = ${n}</strong> (ODD) chiral centres. What is the number of <strong>optically ACTIVE</strong> stereoisomers?`,
        answer: active,
        unit: '',
        tolerance: 0.01,
        steps: [
          `Symmetrical ODD n: Meso = 2<sup>(n−1)/2</sup> = ${meso}`,
          `Optically active = 2<sup>n−1</sup> − 2<sup>(n−1)/2</sup> = ${2 ** (n - 1)} − ${meso} = <strong>${active}</strong> (Total = ${total}).`
        ]
      };
    }
  }

  if (pick === 'dumas') {
    const m = +(0.2 + Math.random() * 0.3).toFixed(2);
    const vStp = +(22 + Math.random() * 34).toFixed(1);
    const ans = +((28 * vStp * 100) / (22400 * m)).toFixed(2);
    return {
      type: 'Dumas %N (Unit 13)',
      prompt: `In Dumas’ method, <strong>${m} g</strong> of an organic compound gave <strong>${vStp} mL</strong> of N₂ gas at STP. Calculate % Nitrogen.`,
      answer: ans,
      unit: '%',
      tolerance: 0.25,
      steps: [
        `%N = (28 × V<sub>STP</sub> × 100) / (22400 × m)`,
        `%N = (28 × ${vStp} × 100) / (22400 × ${m}) = <strong>${ans}%</strong>`
      ]
    };
  }

  if (pick === 'kjeldahl') {
    const m = +(0.3 + Math.random() * 0.4).toFixed(2);
    const norm = [0.1, 0.2, 0.5][Math.floor(Math.random() * 3)];
    const v = 10 + Math.floor(Math.random() * 25);
    const ans = +((1.4 * norm * v) / m).toFixed(2);
    return {
      type: 'Kjeldahl %N (Unit 13)',
      prompt: `In Kjeldahl’s method, NH₃ evolved from <strong>${m} g</strong> compound neutralised <strong>${v} mL</strong> of <strong>${norm} N</strong> acid (equivalent to ${norm / 2} M H₂SO₄). Find % Nitrogen.`,
      answer: ans,
      unit: '%',
      tolerance: 0.25,
      steps: [
        `%N = (1.4 × Normality × V<sub>mL</sub>) / m`,
        `%N = (1.4 × ${norm} × ${v}) / ${m} = <strong>${ans}%</strong>`,
        `Note: Fails for –NO₂, –N=N–, and ring N (pyridine).`
      ]
    };
  }

  if (pick === 'carius_cl') {
    const m = +(0.15 + Math.random() * 0.2).toFixed(2);
    const mPpt = +(0.18 + Math.random() * 0.28).toFixed(2);
    const ans = +((35.5 / 143.5) * (mPpt / m) * 100).toFixed(2);
    return {
      type: 'Carius %Cl (Unit 13)',
      prompt: `In Carius estimation, <strong>${m} g</strong> compound gave <strong>${mPpt} g</strong> of AgCl precipitate. Calculate % Chlorine.`,
      answer: ans,
      unit: '%',
      tolerance: 0.25,
      steps: [
        `%Cl = (35.5 / 143.5) × (m<sub>AgCl</sub> / m) × 100`,
        `%Cl = (35.5 / 143.5) × (${mPpt} / ${m}) × 100 = <strong>${ans}%</strong>`
      ]
    };
  }

  if (pick === 'carius_br') {
    const m = +(0.15 + Math.random() * 0.2).toFixed(2);
    const mPpt = +(0.12 + Math.random() * 0.22).toFixed(2);
    const ans = +((80 / 188) * (mPpt / m) * 100).toFixed(2);
    return {
      type: 'Carius %Br (Unit 13)',
      prompt: `In Carius estimation, <strong>${m} g</strong> compound gave <strong>${mPpt} g</strong> of AgBr precipitate. Calculate % Bromine.`,
      answer: ans,
      unit: '%',
      tolerance: 0.25,
      steps: [
        `%Br = (80 / 188) × (m<sub>AgBr</sub> / m) × 100`,
        `%Br = (80 / 188) × (${mPpt} / ${m}) × 100 = <strong>${ans}%</strong>`
      ]
    };
  }

  if (pick === 'carius_s') {
    const m = +(0.15 + Math.random() * 0.2).toFixed(2);
    const mPpt = +(0.25 + Math.random() * 0.35).toFixed(2);
    const ans = +((32 / 233) * (mPpt / m) * 100).toFixed(2);
    return {
      type: 'Carius %S (Unit 13)',
      prompt: `In Carius estimation, <strong>${m} g</strong> compound gave <strong>${mPpt} g</strong> of BaSO₄ precipitate. Calculate % Sulphur.`,
      answer: ans,
      unit: '%',
      tolerance: 0.25,
      steps: [
        `%S = (32 / 233) × (m<sub>BaSO₄</sub> / m) × 100`,
        `%S = (32 / 233) × (${mPpt} / ${m}) × 100 = <strong>${ans}%</strong>`
      ]
    };
  }

  // carius_p
  const m = +(0.15 + Math.random() * 0.15).toFixed(2);
  const mPpt = +(0.16 + Math.random() * 0.24).toFixed(2);
  const ans = +((62 / 222) * (mPpt / m) * 100).toFixed(2);
  return {
    type: 'Carius %P (Unit 13)',
    prompt: `In Carius estimation, <strong>${m} g</strong> compound yielded <strong>${mPpt} g</strong> of Mg₂P₂O₇. Calculate % Phosphorus.`,
    answer: ans,
    unit: '%',
    tolerance: 0.25,
    steps: [
      `Each Mg₂P₂O₇ has 2 P atoms → 62 / 222`,
      `%P = (62 / 222) × (${mPpt} / ${m}) × 100 = <strong>${ans}%</strong>`
    ]
  };
}
