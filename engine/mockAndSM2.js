/* =====================================================================
   engine/mockAndSM2.js
   - True SM-2 Spaced Repetition Scheduler (Again / Hard / Good / Easy)
   - Hard 45-Question Organic Mock (+4 / -1, Confidence Tagging,
     Post-Test Blind-Spot Matrix)
   - 3-Minute Rapid-Fire "Boss Rush" modes (20 Reagents, 15 Tests, 10 Traps)
   - Daily 5-Min Warmup personalized generator
   ===================================================================== */

import { loadState, saveState, todayISO } from './voiceAndState.js';
import { getAllCards, buildQuestionFromCard, buildNotIncorrectQuestion } from './questionGenerator.js';
import { POC_TESTS, POC_BIO_CARDS } from '../data/poc_biomolecules.js';
import { generateRandomRoadmap } from './roadmapGraph.js';
import { WORD_SWAP_TRAPS } from '../data/twin_reactions.js';

/* ---------- SM-2 SPACED REPETITION ---------- */
export function getSM2Entry(cardId) {
  const st = loadState();
  return st.sm2[cardId] || { reps: 0, interval: 0, ease: 2.5, due: todayISO(), lapses: 0 };
}

export function reviewSM2(cardId, quality) {
  // quality: 1 = Again, 3 = Hard, 4 = Good, 5 = Easy
  const st = loadState();
  const entry = { ...getSM2Entry(cardId) };

  if (quality < 3) {
    entry.reps = 0;
    entry.interval = 1;
    entry.lapses = (entry.lapses || 0) + 1;
  } else {
    if (entry.reps === 0) entry.interval = 1;
    else if (entry.reps === 1) entry.interval = 6;
    else entry.interval = Math.round(entry.interval * entry.ease);
    if (quality === 3) entry.interval = Math.max(1, Math.round(entry.interval * 0.8));
    if (quality === 5) entry.interval = Math.round(entry.interval * 1.3);
    entry.reps += 1;
  }

  entry.ease = Math.max(1.3, +(entry.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2));
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + entry.interval);
  entry.due = dueDate.toISOString().slice(0, 10);

  st.sm2[cardId] = entry;
  saveState(st);
  return entry;
}

export function getDueCards(limit = 15) {
  const st = loadState();
  const today = todayISO();
  const all = getAllCards();
  const due = all.filter((c) => {
    const rec = st.sm2[c.id];
    return rec && rec.due <= today;
  });
  due.sort((a, b) => (st.sm2[b.id]?.lapses || 0) - (st.sm2[a.id]?.lapses || 0));
  return due.slice(0, limit);
}

export function logMistake(cardId, chapterId, reason = 'Concept Gap') {
  const st = loadState();
  st.wrongLog.unshift({ cardId, chapterId, reason, ts: Date.now() });
  if (st.wrongLog.length > 200) st.wrongLog.pop();
  saveState(st);
}

/* ---------- 45-QUESTION HARD ORGANIC MOCK ---------- */
export function buildMockTest45() {
  const all = getAllCards();
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  const questions = [];

  // Mix of Direct Product, Missing Reagent, Statement I/II, A-R, and NOT/INCORRECT
  let idx = 0;
  while (questions.length < 40 && idx < shuffled.length * 2) {
    const card = shuffled[idx % shuffled.length];
    const mod = questions.length % 5;
    const fmt = mod === 0 ? 'product' : mod === 1 ? 'reagent' : mod === 2 ? 'ar' : mod === 3 ? 'statement' : 'product';
    questions.push(buildQuestionFromCard(card, fmt));
    idx++;
  }
  // Inject 5 high-yield NOT/INCORRECT trap questions
  for (let i = 0; i < 5; i++) {
    questions.push(buildNotIncorrectQuestion());
  }
  return questions.slice(0, 45).sort(() => Math.random() - 0.5);
}

export function computeBlindSpotMatrix(answersLog) {
  // answersLog: [{ q, selected, correct, confidence, timeSec }]
  let score = 0;
  let right = 0;
  let wrong = 0;
  let skipped = 0;
  const gaps = {
    'Concept Gap': 0,
    'NOT/INCORRECT Read Slip': 0,
    'Reagent Confusion': 0,
    'Time Overrun (>45s)': 0,
    'Overconfident Guess': 0
  };
  const byChapter = {};

  for (const row of answersLog) {
    const ch = row.q.chapterId || 'mixed';
    if (!byChapter[ch]) byChapter[ch] = { right: 0, wrong: 0, total: 0 };
    byChapter[ch].total += 1;

    if (row.selected === null || row.selected === undefined) {
      skipped++;
      continue;
    }
    if (row.correct) {
      score += 4;
      right++;
      byChapter[ch].right += 1;
    } else {
      score -= 1;
      wrong++;
      byChapter[ch].wrong += 1;
      if (row.q.format === 'NOT / INCORRECT Trap') gaps['NOT/INCORRECT Read Slip']++;
      else if (row.q.format === 'Missing Reagent MCQ') gaps['Reagent Confusion']++;
      else gaps['Concept Gap']++;
      if (row.timeSec > 45) gaps['Time Overrun (>45s)']++;
      if (row.confidence === 'Sure') gaps['Overconfident Guess']++;
    }
  }

  return { score, max: answersLog.length * 4, right, wrong, skipped, gaps, byChapter };
}

/* ---------- 3-MINUTE BOSS RUSH ---------- */
export function buildBossRush(mode = 'reagents') {
  const all = getAllCards();
  if (mode === 'tests') {
    const pool = [...POC_TESTS].sort(() => Math.random() - 0.5).slice(0, 15);
    return pool.map((t) => {
      const others = POC_TESTS.filter((x) => x.id !== t.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [t.positive, ...others.map((o) => o.positive)].sort(() => Math.random() - 0.5);
      return {
        hash: `rush-test:${t.id}`,
        format: 'Boss Rush · Test',
        cardId: 'u20-tollens-fehling',
        chapterId: 'u20',
        syncTag: 'NCERT Core',
        citation: 'NMC Unit 20 POC',
        isTrap: false,
        stem: `What positive observation defines the <strong>${t.name} test</strong> (${t.reagent})?`,
        svgParams: null,
        options: opts,
        answer: opts.indexOf(t.positive),
        hint1: `Reagent used: ${t.reagent}`,
        hint2: 'Focus on colour / precipitate / gas evolution.',
        mechanism: `${t.name} (${t.reagent}) → ${t.positive}.`,
        trick: `Remember ${t.name} → ${t.positive.slice(0, 30)}.`,
        trap: null
      };
    });
  }

  if (mode === 'traps') {
    return Array.from({ length: 10 }, () => buildNotIncorrectQuestion());
  }

  // Default: 20 Reagents
  return [...all].sort(() => Math.random() - 0.5).slice(0, 20).map((c) => buildQuestionFromCard(c, 'reagent'));
}

/* ---------- DAILY 5-MIN WARMUP ---------- */
export function buildDailyWarmup() {
  const all = getAllCards();
  const due = getDueCards(2);
  const weakPick = due.length >= 2
    ? due
    : [...due, ...all.filter((c) => !due.includes(c)).sort(() => Math.random() - 0.5)].slice(0, 2);

  const namedPick = all.filter((c) => c.type.includes('Named') || c.name.includes('Reaction') || c.chapterId === 'u17')
    .sort(() => Math.random() - 0.5)[0] || all[0];

  const ws = WORD_SWAP_TRAPS[Math.floor(Math.random() * WORD_SWAP_TRAPS.length)];
  const roadmap = generateRandomRoadmap(2, 3);

  return {
    dueQuestions: weakPick.map((c) => buildQuestionFromCard(c, 'product')),
    namedQuestion: buildQuestionFromCard(namedPick, 'reagent'),
    wordSwap: ws,
    miniRoadmap: roadmap
  };
}
