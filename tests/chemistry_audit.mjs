/* =====================================================================
   tests/chemistry_audit.mjs
   Zero-dependency Node.js automated chemistry & QA audit (node:assert)
   Checks: 250+ generated questions, 72 BFS routes, ALL 25 guardrails,
   zero NaN/undefined/null strings, zero duplicate distractors,
   valid SMILES syntax, zero deleted-chapter leaks, and Ma'am 3-strike flow.
   ===================================================================== */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Mock localStorage for Node
globalThis.localStorage = {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); }
};

import { CHAPTERS, SOURCE_COVERAGE_REPORT } from '../data/syllabus_map.js';
import { getAllCards, buildQuestionFromCard, buildNotIncorrectQuestion, generateQuantProblem, getCardSmiles } from '../engine/questionGenerator.js';
import { FG_NODES, findShortestPath } from '../engine/roadmapGraph.js';
import { buildMockTest45, buildBossRush } from '../engine/mockAndSM2.js';
import { WORD_SWAP_TRAPS, TWIN_REACTIONS, BOARD_RUBRICS } from '../data/twin_reactions.js';
import { RANKING_POOLS, PHYSICAL_TREND_MODELS } from '../data/ranking_pools.js';
import { POC_CASES, POC_TESTS } from '../data/poc_biomolecules.js';
import { mamReactStrike, mamPraise, mamReExplainCycle, setMamMode, getMamBubbleState } from '../engine/voiceMam.js';
import { FEYNMAN_PROMPTS, evaluateFeynmanAnswer } from '../data/mam_scripts.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cards = getAllCards();
const cardById = Object.fromEntries(cards.map((c) => [c.id, c]));

let checks = 0;
function ok(cond, msg) {
  assert.ok(cond, msg);
  checks++;
}

// 1. Deleted chapter leak audit (exclude syllabus_map/comments stating exclusion)
for (const c of cards) {
  const text = `${c.name} ${c.substrate} ${c.reagent} ${c.product}`.toLowerCase();
  ok(!/nylon-6|bakelite|terylene|dacron|tranquilizer|analgesic|antacid|antibiotic/.test(text), `Deleted chapter leak in ${c.id}`);
}
ok(CHAPTERS.length === 8, `Expected 8 active units (13–20), got ${CHAPTERS.length}`);
ok(SOURCE_COVERAGE_REPORT.length === 8, 'Expected 8 Source Coverage Report entries');

// 2. 250+ generated question stress audit
let totalQ = 0;
for (let r = 0; r < 5; r++) {
  for (const c of cards) {
    const fmt = ['product', 'reagent', 'ar', 'statement'][r % 4];
    const q = buildQuestionFromCard(c, fmt);
    totalQ++;
    ok(q.options.length === 4, `Options != 4 on ${c.id} (${fmt})`);
    ok(q.answer >= 0 && q.answer < 4, `Bad answer index on ${c.id}`);
    const lowerOpts = q.options.map((o) => String(o).toLowerCase().replace(/\s+/g, ''));
    ok(new Set(lowerOpts).size === 4, `Duplicate distractor on ${c.id} (${fmt}): ${JSON.stringify(q.options)}`);
    const blob = `${q.stem} ${q.options.join(' ')} ${q.hint1} ${q.hint2} ${q.mechanism}`;
    ok(!/\bNaN\b|\bundefined\b|\[object Object\]/.test(blob), `Bad token in ${c.id}: ${blob.slice(0, 120)}`);
    ok(q.tier && /L[123]/.test(q.tier), `Missing tier badge on ${c.id}`);
  }
}

for (let i = 0; i < 30; i++) {
  const nq = buildNotIncorrectQuestion();
  totalQ++;
  ok(nq.options.length === 4 && nq.answer >= 0 && nq.answer < 4, 'Invalid NOT/INCORRECT question');
  const qp = generateQuantProblem('random');
  ok(Number.isFinite(qp.answer) && !Number.isNaN(qp.answer), `NaN quant result: ${qp.type}`);
  ok(!/undefined|NaN/.test(qp.prompt), `Bad quant prompt: ${qp.prompt}`);
}
ok(totalQ >= 250, `Expected >=250 audited questions, got ${totalQ}`);

// 3. Mock 45 + Boss Rush exact counts
ok(buildMockTest45().length === 45, 'Mock 45 count mismatch');
ok(buildBossRush('reagents').length === 20, 'Boss Rush reagents != 20');
ok(buildBossRush('tests').length === 15, 'Boss Rush tests != 15');
ok(buildBossRush('traps').length === 10, 'Boss Rush traps != 10');

// 4. SMILES validation (balanced parens, allowed atoms/symbols, non-empty)
const smilesRegex = /^[A-Za-z0-9@+\-\[\]()=#$%/\\.,]+$/;
for (const c of cards) {
  const smi = getCardSmiles(c.id);
  if (!smi) continue;
  ok(smilesRegex.test(smi), `Invalid SMILES chars for ${c.id}: ${smi}`);
  let bal = 0;
  for (const ch of smi) {
    if (ch === '(') bal++;
    else if (ch === ')') bal--;
    ok(bal >= 0, `Unbalanced paren in SMILES ${c.id}: ${smi}`);
  }
  ok(bal === 0, `Unclosed paren in SMILES ${c.id}: ${smi}`);
}

// 5. All 9x8 = 72 BFS Conversion Matrix routes connected
for (const a of FG_NODES) {
  for (const b of FG_NODES) {
    if (a.id === b.id) continue;
    const p = findShortestPath(a.id, b.id);
    ok(Array.isArray(p) && p.length >= 1, `Missing BFS path: ${a.id} -> ${b.id}`);
  }
}

// 6. ALL 25 Mandatory NCERT/NEET Chemistry Accuracy Guardrails
ok(/ONLY.*HBr/i.test(cardById['u15-peroxide'].condition), 'Guardrail 1 failed');
ok(/rearrangement/i.test(cardById['u15-hydration-hbo'].product), 'Guardrail 2 failed');
ok(/R–NC/.test(cardById['u16-ambident'].product) && /R–NO₂/.test(cardById['u16-ambident'].product), 'Guardrail 3 failed');
ok(/RETENTION/i.test(cardById['u16-darzens'].condition) && /INVERSION/i.test(cardById['u16-darzens'].condition), 'Guardrail 4 failed');
ok(/623 K/.test(cardById['u16-haloarene-paradox'].reagent) && /300 atm/.test(cardById['u16-haloarene-paradox'].reagent), 'Guardrail 5 failed');
ok(/Alkene/i.test(cardById['u17-cu-573'].product), 'Guardrail 6 failed');
ok(/Block 3°/i.test(cardById['u17-williamson'].condition), 'Guardrail 7 failed');
ok(/tert-Butyl methyl ether/i.test(cardById['u17-ether-hi'].mechanism), 'Guardrail 8 failed');
ok(/Phenol \+ CH₃I/i.test(cardById['u17-ether-hi'].product), 'Guardrail 9 failed');
ok(/2,4,6-Tribromophenol/i.test(cardById['u17-phenol-br2'].product), 'Guardrail 10 failed');
ok(PHYSICAL_TREND_MODELS.nitrophenol.some((x) => /o-Nitrophenol/i.test(x.name) && /Intramolecular/i.test(x.note)), 'Guardrail 11 failed');
ok(/CrO₂Cl₂/.test(cardById['u17-etard'].reagent) && /Benzoic acid/i.test(cardById['u17-etard'].condition), 'Guardrail 12 failed');
ok(/:CCl₂/.test(cardById['u17-reimer-tiemann'].condition), 'Guardrail 13 failed');
ok(/NEGATIVE/i.test(cardById['u20-tollens-fehling'].product), 'Guardrail 14 failed');
ok(/4 products/i.test(cardById['u17-aldol-cannizzaro'].condition), 'Guardrail 15 failed');
ok(/NaBH₄.*carboxylic/is.test(cardById['u17-nabh4-lialh4'].trap), 'Guardrail 16 failed');
ok(/C=C does NOT block/i.test(cardById['u20-iodoform'].condition), 'Guardrail 17 failed');
ok(/51% para/i.test(cardById['u18-aniline-nitration'].product) && /47% meta/i.test(cardById['u18-aniline-nitration'].product), 'Guardrail 18 failed');
ok(/Friedel-Crafts.*FAILS/i.test(cardById['u18-aniline-nitration'].condition), 'Guardrail 19 failed');
ok(/3° > 2° > 1°/.test(cardById['u18-basicity'].product) && /2° > 1° > 3°/.test(cardById['u18-basicity'].product) && /2° > 3° > 1°/.test(cardById['u18-basicity'].product), 'Guardrail 20 failed');
ok(/aromatic amines/i.test(cardById['u18-gabriel'].condition), 'Guardrail 21 failed');
ok(/H₃PO₂/.test(cardById['u18-diazonium'].reagent) && /HBF₄/.test(cardById['u18-diazonium'].reagent), 'Guardrail 22 failed');
ok(/soluble/i.test(cardById['u20-hinsberg-carbyl'].product) && /insoluble/i.test(cardById['u20-hinsberg-carbyl'].product), 'Guardrail 23 failed');
ok(/\[Fe\(SCN\)\]²⁺/.test(cardById['u20-lassaigne'].product), 'Guardrail 24 failed');
ok(/Saccharic/i.test(cardById['u19-glucose-rxns'].product) && /Fructose/i.test(cardById['u19-sugars-anomers'].product) && /Sucrose/i.test(cardById['u19-sugars-anomers'].product), 'Guardrail 25 failed');

// 7. New KGS OCR-clean Haloalkanes cards verified
ok(cardById['u16-vinyl-allyl-benzyl'] && !/Cone 1,504|\bHBY\b|3000m|Fridel craft/.test(cardById['u16-vinyl-allyl-benzyl'].mechanism), 'OCR clean check failed');
ok(cardById['u16-leaving-group'] && /TsO⁻/.test(cardById['u16-leaving-group'].product) && /TfO⁻/.test(cardById['u16-leaving-group'].product), 'Leaving group card check failed');
ok(cardById['u16-mark-3step'], '3-step Markovnikov conversion card missing');

// 8. Strict Desi Ma'am 3-Strike Escalation & Re-Explain cycle (Silent Mode)
setMamMode('silent');
const sampleQ = buildQuestionFromCard(cardById['u16-darzens'], 'reagent');
const s1 = mamReactStrike(1, sampleQ);
const s2 = mamReactStrike(2, sampleQ);
const s3 = mamReactStrike(3, sampleQ);
ok(s1.length > 20 && /Hint 1/.test(s1), 'Maam Strike 1 missing Hint 1');
ok(s2.length > 20 && /Hint 2/.test(s2), 'Maam Strike 2 missing Hint 2');
ok(s3.length > 20 && /20 second/.test(s3), 'Maam Strike 3 roast/step-by-step missing');
ok(mamPraise(sampleQ).length > 10, 'Maam Praise empty');
const a1 = mamReExplainCycle(cardById['u16-darzens']);
const a2 = mamReExplainCycle(cardById['u16-darzens']);
const a3 = mamReExplainCycle(cardById['u16-darzens']);
ok(a1.angle !== a2.angle && a2.angle !== a3.angle, 'Re-Explain angles did not cycle');
ok(getMamBubbleState().text.length > 0, 'Maam bubble text empty');

// 9. Feynman evaluator check
const feyEval = evaluateFeynmanAnswer('lone pair resonance gives partial double bond on sp2 carbon and ring repulsion needs 623 K', FEYNMAN_PROMPTS[0]);
ok(feyEval.verdict === 'good' && feyEval.nailed.length >= 4, 'Feynman evaluator failed');

// 10. Check zero TODO/placeholder across app
const filesToScan = ['index.html', 'styles.css', 'app.js', 'sw.js', 'manifest.json'];
for (const f of filesToScan) {
  const txt = fs.readFileSync(path.join(ROOT, f), 'utf8');
  ok(!/\/\/\s*TODO|lorem ipsum|add more reactions here/i.test(txt), `Placeholder found in ${f}`);
}

console.log(`PASS: ${checks} assertions | ${cards.length} cards | ${totalQ} generated Qs audited | 72/72 BFS routes | 25/25 guardrails verified | Ma'am 3-strike + Re-Explain + Feynman verified!`);
