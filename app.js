/* =====================================================================
   app.js — OrbitalLab UI Controller & Router
   Pure ES Module, zero dependencies, 100% client-side offline PWA.
   ===================================================================== */

import { CHAPTERS, QUEST_PATH, NOTES_VS_NCERT_ALERTS, SYLLABUS_META, SOURCE_COVERAGE_REPORT, IGNORED_SOURCES } from './data/syllabus_map.js';
import { IUPAC_DRILLS, ALPHA_H_DRILLS, QUANT_TEMPLATES } from './data/class11_data.js';
import { MECHANISMS, MUTANT_TEMPLATES } from './data/class12_data.js';
import { POC_TESTS, POC_CASES } from './data/poc_biomolecules.js';
import { RANKING_POOLS, PHYSICAL_TREND_MODELS } from './data/ranking_pools.js';
import { TWIN_REACTIONS, WORD_SWAP_TRAPS, BOARD_RUBRICS } from './data/twin_reactions.js';
import { FEYNMAN_PROMPTS, evaluateFeynmanAnswer, MAM_SCRIPTS } from './data/mam_scripts.js';

import {
  loadState, saveState, addXP, recordMastery, getChapterMastery,
  saveCardOverride, resetCardOverride, exportBackupJSON, importBackupJSON,
  speakText, stopSpeaking, todayISO
} from './engine/voiceAndState.js';
import {
  onMamUpdate, setMamMode, setMamLang, setMamVoice, setMamRate, getAvailableIndianVoices,
  hasHindiVoicePack, stopMamSpeech, mamReactStrike, mamPraise, mamReExplainCycle,
  renderMamFloatingBar, startFeynmanSpeechInput, getMamBubbleState, speakAsMamDual
} from './engine/voiceMam.js';
import {
  LAB_PRESETS, OBSERVATION_FILTERS, getLabPresetForCard, getLabPresetById, renderLabChamberSVG
} from './engine/labChamber.js';
import {
  CINEMA_MECHANISMS, renderCinemaFrameSVG, renderReactionCoordSyncSVG
} from './engine/mechanismCinema.js';
import {
  renderCE, renderKatexMath, hydrateSmilesElements, STEREO_3D_MODELS, mount3DMolecule,
  renderBarChartJS, fireVictoryConfetti, animateStaggerCards
} from './engine/chemRenderer.js';
import {
  icon, renderReactionStageSVG, renderMechanismSVG, renderTestTubeSVG, renderBenzeneSVG
} from './engine/animations.js';
import {
  getAllCards, getCardsByChapter, buildQuestionFromCard, buildNotIncorrectQuestion, generateQuantProblem
} from './engine/questionGenerator.js';
import { FG_NODES, FG_EDGES, findShortestPath, generateRandomRoadmap, RETRO_CASES } from './engine/roadmapGraph.js';
import {
  REAGENT_FORKS, CHEMO_SELECTIVITY_CASES, GLOW_BENZENES, STEREO_OUTCOMES,
  SKELETAL_CHALLENGES, renderEnergyCurveSVG, computePropertyTrends, renderGlowPanelSVG
} from './engine/simulators.js';
import {
  reviewSM2, getDueCards, logMistake, buildMockTest45, computeBlindSpotMatrix,
  buildBossRush, buildDailyWarmup
} from './engine/mockAndSM2.js';
import { printChapterCheatSheet, printCustomMockPaper } from './engine/cheatSheetPrint.js';

const root = document.getElementById('app-root');
const toastRoot = document.getElementById('toast-root');
const backdrop = document.getElementById('drawer-backdrop');

let currentRoute = 'home';
let activeQuiz = null;    // Shared Focus Mode MCQ state
let activeCardId = null;  // For Edit / Notes drawers
let simState = {
  tab: 'ea', eaMode: 'sn1', eaSub: 'neutral', eaTemp: 50,
  forkIdx: 0, chemoIdx: 0, glowIdx: 0,
  carbons: 4, branching: 0, propSub: '-NO2',
  alphaIdx: 0
};
let mechState = { idx: 0, step: 0, answered: false, correct: false };
let pocState = { caseIdx: 0, used: {}, guessed: false, resultMsg: '' };
let rankState = { poolIdx: 0, order: [], checked: false };
let skeletalState = { challengeIdx: 0, tool: 'benzene', stamps: [] };
let mockState = null;
let rushTimer = null;
let focusTimer = null;
let focusSecsLeft = 60;
let feynmanState = { idx: 0, text: '', result: null };
let stereo3dState = { idx: 0, mirror: false };

onMamUpdate((b) => {
  const txtEl = document.getElementById('mam-live-text');
  const bar = document.getElementById('mam-voice-bar');
  if (txtEl) txtEl.textContent = b.text;
  if (bar) {
    bar.classList.remove('warn', 'scold', 'praise');
    if (b.mood === 'praise') bar.classList.add('praise');
    else if (b.mood === 'scold' || b.mood === 'roast') bar.classList.add('scold');
    else if (b.mood === 'warn') bar.classList.add('warn');
    const wave = bar.querySelector('.mam-wave');
    if (wave) wave.classList.toggle('active', b.speaking);
  }
});

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastRoot.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function setFocusMode(isFocus) {
  root.classList.toggle('focus-active', isFocus);
}

function syncHeader() {
  const st = loadState();
  const validTheme = ['light', 'dark', 'sepia'].includes(st.theme) ? st.theme : 'light';
  const validFont = ['modern', 'soft', 'classic', 'system'].includes(st.fontTheme) ? st.fontTheme : 'modern';
  document.documentElement.setAttribute('data-theme', validTheme);
  document.documentElement.setAttribute('data-font', validFont);
  const bBtn = document.getElementById('mode-board');
  const nBtn = document.getElementById('mode-neet');
  if (bBtn && nBtn) {
    bBtn.classList.toggle('active', st.examMode === 'board');
    bBtn.setAttribute('aria-pressed', String(st.examMode === 'board'));
    nBtn.classList.toggle('active', st.examMode === 'neet');
    nBtn.setAttribute('aria-pressed', String(st.examMode === 'neet'));
  }
  const mamSel = document.getElementById('mam-mode-select');
  if (mamSel) mamSel.value = st.mamMode || 'strict';
  const phaseLbl = document.getElementById('phase-label');
  if (phaseLbl) phaseLbl.textContent = st.phase === 'board-phase' ? 'Board Phase' : 'NEET Sprint';
  const xpEl = document.getElementById('xp-count');
  if (xpEl) xpEl.textContent = st.xp || 0;
  const sEl = document.getElementById('streak-count');
  if (sEl) sEl.textContent = `${st.streak || 1}d`;
}

function syncTagPill(tag) {
  if (tag === 'NCERT Core') return `<span class="pill pill-teal">${tag}</span>`;
  if (tag === 'Conflict / Verify Alert') return `<span class="pill pill-rose">Trap Check</span>`;
  return `<span class="pill pill-amber">Extra Trick</span>`;
}

/* ---------- DRAWER CONTROLLERS ---------- */
const ALL_DRAWERS = ['drawer-search', 'drawer-notes', 'drawer-edit', 'drawer-guide'];

function openDrawer(id) {
  ALL_DRAWERS.forEach((d) => {
    const el = document.getElementById(d);
    if (el) el.hidden = d !== id;
  });
  backdrop.hidden = false;
  if (id === 'drawer-search') {
    const inp = document.getElementById('global-search-input');
    renderSearchQuickChips();
    renderSearchResults(inp.value);
    setTimeout(() => inp.focus(), 40);
  }
}

function closeDrawers() {
  ALL_DRAWERS.forEach((d) => {
    const el = document.getElementById(d);
    if (el) el.hidden = true;
  });
  backdrop.hidden = true;
}

function openGuideDrawer() {
  document.getElementById('guide-drawer-body').innerHTML = `
    <div class="guide-section">
      <h3>Roz 20 Minute Kaise Padhein? (Daily Formula)</h3>
      <ul>
        <li><strong>0–5 min:</strong> Home par <strong>Daily 5-Min Warmup</strong> button dabao — weak + trap + named reaction auto mix milega.</li>
        <li><strong>5–12 min:</strong> Ek chapter kholo, <strong>Auto-Story Mode</strong> chalao ya <strong>Mechanism Cinema</strong> mein animated arrows dekho.</li>
        <li><strong>12–17 min:</strong> <strong>SM-2 Mistake Vault</strong> ke due cards aur <strong>Observation Se Pehchano</strong> lab tests revise karo.</li>
        <li><strong>17–20 min:</strong> <strong>3-Min Boss Rush</strong> ya <strong>Feynman</strong> mein ek topic bol ke lock karo!</li>
      </ul>
    </div>
    <div class="guide-section">
      <h3>Top Bar Buttons Ka Kaam</h3>
      <ul>
        <li><strong>Board / NEET:</strong> Board mode mein written conditions &amp; rubrics; NEET mode mein +4/−1, timer ring &amp; trap alerts.</li>
        <li><strong>NEET Sprint / Board Phase:</strong> Home order aur priority switch karta hai.</li>
        <li><strong>Ma’am Voice Mode:</strong> <em>Strict Ma’am</em> (halki caring daant + hints), <em>Friendly Didi</em>, ya <em>Silent Mode</em> (sirf animated text bubble).</li>
        <li><strong>Theme Icon:</strong> Tap karke 3 themes ghumao — <em>Lab Paper</em>, <em>Midnight Slate</em>, aur <em>Warm Sepia Book</em>.</li>
        <li><strong>XP | Streak Badge:</strong> Click karke Font Switcher, Voice Language (<code>hi-IN</code>/<code>en-IN</code>), Analytics aur JSON Backup kholo.</li>
      </ul>
    </div>
    <div class="guide-section">
      <h3>Lab Chamber, Observation Filter &amp; Cinema</h3>
      <ul>
        <li><strong>Lab Chamber:</strong> Har test/reaction mein asli color change, rising gas bubbles (<code>↑</code>), settling ppt (<code>↓</code>) aur smell/temp chips dikhte hain.</li>
        <li><strong>Observation Se Pehchano:</strong> Chip dabao (e.g. <em>Yellow ppt</em> ya <em>Silver Mirror</em>) — saare matching tests ek jagah milenge!</li>
        <li><strong>Mechanism Cinema:</strong> Play/Pause, 0.5×–2× speed aur draggable scrubber se electron dots aur rearrangement jump dekho.</li>
        <li><strong>Reaction Coord Sync &amp; Swipe Reveal:</strong> Simulators mein slider ghumao aur Before → After wipe karke yaad karo.</li>
      </ul>
    </div>
    <div class="guide-section">
      <h3>Keyboard Shortcuts &amp; Mobile Touch</h3>
      <ul>
        <li><code>1–4</code> Options select karo &nbsp;|&nbsp; <code>H</code> Hint lo &nbsp;|&nbsp; <code>R</code> Ma’am Phir Se Samjhao</li>
        <li><code>F</code> Reagent Fork &nbsp;|&nbsp; <code>E</code> Energy/Stereo &nbsp;|&nbsp; <code>S</code> Reveal &nbsp;|&nbsp; <code>N</code> Next</li>
        <li><code>B</code> Board/NEET toggle &nbsp;|&nbsp; <code>/</code> Global Reagent Search &nbsp;|&nbsp; <code>Esc</code> Drawer band</li>
        <li>Mobile par horizontal Quest Path swipe karo aur saare buttons comfortable tap-size mein hain.</li>
      </ul>
    </div>
    <div class="guide-section">
      <h3>Offline Install &amp; Backup</h3>
      <ul>
        <li><strong>Chrome / Edge:</strong> Address bar ya menu mein <strong>Install App / Add to Home Screen</strong> dabao — bina internet chalega!</li>
        <li><strong>JSON Backup:</strong> XP badge → Settings → <strong>Export JSON Backup</strong> dabake apna progress save rakho.</li>
      </ul>
    </div>
    <div class="guide-section">
      <h3>Galti Lage Ya Apni Trick Add Karni Ho?</h3>
      <ul>
        <li>Kisi bhi reaction card ya quiz ke bottom dock mein <strong>Edit</strong> dabao. Apni Hinglish trick, correction ya personal note save karo — ye sirf aapke browser mein saved rehta hai!</li>
      </ul>
    </div>
    <button class="btn btn-sm btn-primary btn-block" id="btn-replay-tour">4-Step Tour Dobara Dekho</button>
  `;
  document.getElementById('btn-replay-tour').onclick = () => {
    closeDrawers();
    showTour(0);
  };
  openDrawer('drawer-guide');
}

const TOUR_STEPS = [
  { title: 'OrbitalLab mein swagat hai!', body: 'Ab koi clutter nahi — sirf shaant, saaf Organic Chemistry study space. Upar se kabhi bhi Board / NEET, Theme aur Ma’am Voice mode badal sakte ho.' },
  { title: 'Lab Chamber & Mechanism Cinema', body: 'Har reaction ke saath animated beaker/flask mein asli color change, gas bubbles (↑), ppt (↓) aur glowing electrons wala step-by-step Mechanism Cinema milega.' },
  { title: 'Strict Desi Ma’am Voice Coach', body: 'Galat jawab par direct spoiler nahi — pehle Hint 1, phir Hint 2, aur 3rd try par aasaan Hinglish samjhai! Kabhi bhi "R" dabao "Phir Se Samjhao" ke liye.' },
  { title: 'Hamesha Help Ready (? Guide)', body: 'Top bar mein ? Guide button se kabhi bhi Hinglish User Manual kholo, aur XP badge se Font Switcher + JSON Backup chalao. Chalo shuru karte hain!' }
];

function showTour(startIdx = 0) {
  let idx = startIdx;
  const modal = document.getElementById('tour-modal');
  const draw = () => {
    const s = TOUR_STEPS[idx];
    document.getElementById('tour-step-pill').textContent = `Step ${idx + 1} of ${TOUR_STEPS.length}`;
    document.getElementById('tour-title').textContent = s.title;
    document.getElementById('tour-body').textContent = s.body;
    document.getElementById('tour-next').textContent = idx + 1 >= TOUR_STEPS.length ? 'Shuru Karein!' : 'Aage Badho';
    modal.hidden = false;
  };
  const closeTour = () => {
    modal.hidden = true;
    const st = loadState();
    st.tourSeen = true;
    saveState(st);
  };
  document.getElementById('tour-skip').onclick = closeTour;
  document.getElementById('tour-next').onclick = () => {
    if (idx + 1 >= TOUR_STEPS.length) closeTour();
    else { idx++; draw(); }
  };
  draw();
}

function maybeShowFirstVisitTour() {
  const st = loadState();
  if (!st.tourSeen) setTimeout(() => showTour(0), 500);
}

function renderSearchQuickChips() {
  const chips = ['PCC', 'Hinsberg', 'Zn–Hg', 'SOCl2', 'Cu / 573', 'NaBH4', 'LiAlH4', 'CrO2Cl2', 'HBF4', 'CHCl3', 'HI'];
  document.getElementById('search-quick-chips').innerHTML = chips.map(
    (c) => `<button class="chip" data-qchip="${c}">${c}</button>`
  ).join('');
  document.querySelectorAll('[data-qchip]').forEach((btn) => {
    btn.onclick = () => {
      const inp = document.getElementById('global-search-input');
      inp.value = btn.dataset.qchip;
      renderSearchResults(inp.value);
    };
  });
}

function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const box = document.getElementById('global-search-results');
  const all = getAllCards();
  const hits = !q
    ? all.slice(0, 8)
    : all.filter((c) => `${c.name} ${c.reagent} ${c.substrate} ${c.product} ${c.condition} ${c.trap || ''} ${c.type}`.toLowerCase().includes(q));

  if (!hits.length) {
    box.innerHTML = `<div class="sub-card"><p class="muted">No reagent matched "<strong>${query}</strong>". Try PCC, Hinsberg, SOCl2, NaBH4, CrO2Cl2, or HI.</p></div>`;
    return;
  }

  box.innerHTML = hits.map((c) => `
    <div class="sub-card">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
        <strong>${c.name}</strong>
        ${syncTagPill(c.syncTag)}
      </div>
      <div class="small" style="margin:6px 0;"><strong>Reagent:</strong> ${c.reagent}</div>
      <div class="small muted"><strong>Outcome:</strong> ${c.product}</div>
      ${c.trap ? `<div class="tiny" style="color:var(--rose);margin-top:5px;"><strong>Trap / Limit:</strong> ${c.trap}</div>` : ''}
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="btn btn-sm" data-open-ch="${c.chapterId}">Open ${c.chapterId.toUpperCase()}</button>
        <button class="btn btn-sm btn-ghost" data-edit-card="${c.id}">${icon('edit', 'icon-xs')} Edit</button>
      </div>
    </div>
  `).join('');

  box.querySelectorAll('[data-open-ch]').forEach((b) => b.onclick = () => { closeDrawers(); navigate('chapter', b.dataset.openCh); });
  box.querySelectorAll('[data-edit-card]').forEach((b) => b.onclick = () => openEditDrawer(b.dataset.editCard));
}

function openNotesDrawer(cardId = null, chapterId = null) {
  const title = document.getElementById('notes-drawer-title');
  const body = document.getElementById('notes-drawer-body');
  if (cardId) {
    const card = getAllCards().find((c) => c.id === cardId);
    if (card) {
      title.textContent = card.name;
      body.innerHTML = `
        <div class="rxn-meta" style="margin-bottom:14px;">${syncTagPill(card.syncTag)}</div>
        <div class="sub-card" style="margin-bottom:12px;">
          <div class="tiny" style="text-transform:uppercase;font-weight:700;color:var(--teal);">1 · Golden Key Points</div>
          <p class="small" style="margin-top:6px;"><strong>${card.substrate}</strong> —[${card.reagent}]→ <strong>${card.product}</strong></p>
          <p class="small muted prose-block" style="margin-top:6px;">${card.mechanism}</p>
        </div>
        <div class="sub-card" style="margin-bottom:12px;background:var(--amber-soft);border-color:transparent;">
          <div class="tiny" style="font-weight:700;color:var(--amber);">2 · Hinglish Story &amp; Bawaal Trick</div>
          <p class="small" style="margin-top:4px;">${card.trick}</p>
          <button class="btn btn-sm" id="btn-drawer-reexplain" style="margin-top:10px;">Ma’am, Phir Se Samjhao</button>
        </div>
        ${card.trap ? `<div class="sub-card" style="margin-bottom:12px;background:var(--rose-soft);border-color:transparent;">
          <div class="tiny" style="font-weight:700;color:var(--rose);">3 · Exception / Trap Alert</div>
          <p class="small" style="margin-top:4px;">${card.trap}</p>
        </div>` : `<div class="sub-card" style="margin-bottom:12px;">
          <div class="tiny muted" style="font-weight:700;">3 · Exam Check</div>
          <p class="small">${card.condition || 'Standard condition — verify medium & temperature.'}</p>
        </div>`}
        ${card.customNote ? `<div class="sub-card" style="margin-bottom:12px;">
          <div class="tiny muted">My Personal Note</div>
          <p class="small">${card.customNote}</p>
        </div>` : ''}
        <button class="btn btn-primary btn-block" id="btn-drawer-to-edit">Edit / Add Personal Note</button>
      `;
      document.getElementById('btn-drawer-to-edit').onclick = () => openEditDrawer(card.id);
      document.getElementById('btn-drawer-reexplain').onclick = () => mamReExplainCycle(card);
      openDrawer('drawer-notes');
      return;
    }
  }

  title.textContent = 'Key Exceptions & Trap Alerts';
  const alerts = chapterId ? NOTES_VS_NCERT_ALERTS.filter((a) => a.chapter === chapterId) : NOTES_VS_NCERT_ALERTS;
  body.innerHTML = `
    <p class="small muted prose-block" style="margin-bottom:14px;">High-yield wording checks and common reaction exceptions — default exam rule highlighted in teal.</p>
    ${(alerts.length ? alerts : NOTES_VS_NCERT_ALERTS).map((a) => `
      <div class="sub-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:6px;">
          <strong class="small">${a.topic}</strong>
          <span class="pill pill-rose">Trap</span>
        </div>
        <div class="small" style="margin-top:4px;">${a.examKey}</div>
      </div>
    `).join('')}
  `;
  openDrawer('drawer-notes');
}

function openEditDrawer(cardId) {
  activeCardId = cardId;
  const card = getAllCards().find((c) => c.id === cardId);
  if (!card) return;
  document.getElementById('edit-drawer-body').innerHTML = `
    <p class="small muted" style="margin-bottom:12px;">Custom edits override defaults locally in <code>localStorage</code> and export with your JSON backup.</p>
    <form id="edit-card-form">
      <div class="field"><label>Card Title</label><input id="ed-name" value="${card.name.replace(/"/g, '&quot;')}" /></div>
      <div class="field"><label>Reagent / Conditions</label><textarea id="ed-reag">${card.reagent}</textarea></div>
      <div class="field"><label>Product / Outcome</label><textarea id="ed-prod">${card.product}</textarea></div>
      <div class="field"><label>Memory Trick (Hinglish / English)</label><input id="ed-trick" value="${(card.trick || '').replace(/"/g, '&quot;')}" /></div>
      <div class="field"><label>NCERT Trap Warning</label><textarea id="ed-trap">${card.trap || ''}</textarea></div>
      <div class="field"><label>My Personal Note</label><textarea id="ed-note" placeholder="Write your teacher's mnemonic, page ref, or exam tip...">${card.customNote || ''}</textarea></div>
      <div style="display:flex;gap:8px;">
        <button type="submit" class="btn btn-primary" style="flex:1;">Save Override</button>
        <button type="button" class="btn btn-danger" id="btn-reset-override">Reset</button>
      </div>
    </form>
  `;
  document.getElementById('edit-card-form').onsubmit = (e) => {
    e.preventDefault();
    saveCardOverride(cardId, {
      name: document.getElementById('ed-name').value.trim(),
      reagent: document.getElementById('ed-reag').value.trim(),
      product: document.getElementById('ed-prod').value.trim(),
      trick: document.getElementById('ed-trick').value.trim(),
      trap: document.getElementById('ed-trap').value.trim(),
      customNote: document.getElementById('ed-note').value.trim()
    });
    closeDrawers();
    toast('Personal override saved locally.');
    renderCurrent();
  };
  document.getElementById('btn-reset-override').onclick = () => {
    resetCardOverride(cardId);
    closeDrawers();
    toast('Card reset to default syllabus entry.');
    renderCurrent();
  };
  openDrawer('drawer-edit');
}

/* ---------- ROUTER ---------- */
let routeParam = null;
let cinemaTimer = null;
let storyTimer = null;

function navigate(route, param = null) {
  stopSpeaking();
  stopMamSpeech();
  if (rushTimer) { clearInterval(rushTimer); rushTimer = null; }
  if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
  if (cinemaTimer) { clearInterval(cinemaTimer); cinemaTimer = null; }
  if (storyTimer) { clearInterval(storyTimer); storyTimer = null; }
  currentRoute = route;
  routeParam = param;
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderCurrent();
}

function renderCurrent() {
  const focusRoutes = ['quiz', 'warmup', 'mock', 'rush', 'wordswap', 'quest-level1', 'quest-level2', 'quest-level3', 'quest-level4', 'quest-level5', 'quest-level6', 'voice', 'retro', 'twins', 'quant', 'feynman', 'story'];
  setFocusMode(focusRoutes.includes(currentRoute));

  switch (currentRoute) {
    case 'home': return renderHome();
    case 'chapter': return renderChapter(routeParam);
    case 'story': return renderChapterStory(routeParam);
    case 'observations': return renderObservationFilter();
    case 'quiz': return renderFocusQuiz();
    case 'warmup': return renderWarmup();
    case 'quest-level1': return renderLevel1IUPAC();
    case 'quest-level2': return renderLevel2GOC();
    case 'quest-level3': return renderLevel3Mechanisms();
    case 'quest-level4': return renderLevel4POC();
    case 'quest-level5': return renderChapter('u19');
    case 'quest-level6': return renderLevel6Roadmap();
    case 'simulators': return renderSimulators();
    case 'matrix': return renderConversionMatrix();
    case 'retro': return renderRetrosynthesis();
    case 'twins': return renderTwinDuel();
    case 'wordswap': return renderWordSwap();
    case 'quant': return renderQuantEngine();
    case 'canvas': return renderSkeletalCanvas();
    case 'mock': return renderMock45();
    case 'rush': return renderBossRush(routeParam || 'reagents');
    case 'vault': return renderSM2Vault();
    case 'voice': return renderVoiceRecall();
    case 'feynman': return renderFeynmanDrill();
    case 'rubrics': return renderBoardRubrics();
    case 'print': return renderPrintCenter();
    case 'stats': return renderStatsBackup();
    default: return renderHome();
  }
}

/* =====================================================================
   1. HOME DASHBOARD (Calm, Airy & Decluttered)
   ===================================================================== */
function renderHome() {
  const st = loadState();
  const isBoard = st.phase === 'board-phase';
  const dueCount = getDueCards(99).length;
  const doneMatrix = Object.keys(st.matrixDone || {}).length;
  const totalMatrix = FG_NODES.length * (FG_NODES.length - 1);
  const allCards = getAllCards();
  const overallMastery = Math.round(allCards.reduce((a, c) => a + (st.mastery[c.id] || 0), 0) / Math.max(1, allCards.length));

  const sortedChapters = [...CHAPTERS].sort((a, b) => (isBoard ? b.classLevel - a.classLevel : 0));

  root.innerHTML = `
    <!-- Horizontal Quest Path Strip -->
    <nav class="quest-strip" aria-label="Quest learning path">
      ${QUEST_PATH.map((q, i) => `
        <button class="quest-node ${i === 0 ? 'active' : ''}" data-route="${q.route}">
          <span class="quest-node-num">${q.num}</span>
          <span>${q.title}</span>
        </button>
        ${i < QUEST_PATH.length - 1 ? `<span class="quest-arrow">${icon('chevronRight', 'icon-xs')}</span>` : ''}
      `).join('')}
    </nav>

    <!-- Prominent Single Hero Warmup Banner -->
    <section class="hero-bar">
      <div class="hero-copy">
        <h1>${isBoard ? 'UP Board Phase · Subjective &amp; Named Mastery' : 'NEET Sprint Phase · Calm, Focused Revision'}</h1>
        <p class="prose-block">Daily 20-minute Organic Chemistry flow — animated Lab Chambers, Mechanism Cinema, and smart spaced repetition.</p>
        <div class="hero-meta">
          <span class="pill pill-teal">Mastery ${overallMastery}%</span>
          <span class="pill ${dueCount ? 'pill-rose trap-pulse' : 'pill-green'}">${dueCount} Due</span>
          <span class="pill pill-neutral">Matrix ${doneMatrix}/${totalMatrix}</span>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;min-width:210px;">
        <button class="btn btn-primary" id="btn-warmup">
          ${icon('zap', 'icon-sm')}
          <span>Daily 5-Min Warmup</span>
        </button>
        <button class="btn btn-sm" id="btn-open-alerts">
          ${icon('alert', 'icon-xs')}
          <span>Key Traps &amp; Exceptions</span>
        </button>
      </div>
    </section>

    <!-- Clean 4-Element Chapter Card Grid -->
    <div class="section-head">
      <h2>Chapters (Units 13–20)</h2>
      <span>${allCards.length} concepts · Tap any chapter to explore</span>
    </div>
    <div class="chapter-grid">
      ${sortedChapters.map((ch) => {
        const chCards = getCardsByChapter(ch.id);
        const pct = getChapterMastery(chCards);
        const chDue = chCards.filter((c) => st.sm2[c.id] && st.sm2[c.id].due <= todayISO()).length;
        return `
          <article class="chapter-card">
            <h3 class="ch-title">${ch.title}</h3>
            <div class="progress-track"><div class="progress-fill ${pct >= 80 ? 'green' : ''}" style="width:${pct}%;"></div></div>
            <div class="ch-foot">
              <span class="small muted mono">${pct}% · ${chDue ? `${chDue} due` : `${chCards.length} cards`}</span>
              <button class="btn btn-sm btn-primary" data-open-chapter="${ch.id}">Open</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>

    <!-- Clean Quick-Launch Tool Bar -->
    <div class="section-head">
      <h2>Interactive Labs &amp; Practice</h2>
      <span>Zero clutter · 100% offline</span>
    </div>
    <div class="tool-grid">
      <button class="tool-tile" data-route="quest-level3">${icon('activity', 'icon-md tool-icon')}<strong>Mechanism Cinema</strong><span>18 animated step-by-step mechanisms</span></button>
      <button class="tool-tile" data-route="observations">${icon('flask', 'icon-md tool-icon')}<strong>Observation Se Pehchano</strong><span>Filter tests by ppt, color, gas &amp; smell</span></button>
      <button class="tool-tile" data-route="simulators">${icon('sliders', 'icon-md tool-icon')}<strong>Simulators &amp; 3D Lab</strong><span>Ea sync, Forks, Glow, 3D Flip &amp; Swipe</span></button>
      <button class="tool-tile" data-route="matrix">${icon('grid', 'icon-md tool-icon')}<strong>Conversion Matrix</strong><span>9×9 shortest-path battleship grid</span></button>
      <button class="tool-tile" data-route="retro">${icon('repeat', 'icon-md tool-icon')}<strong>Retrosynthesis Lab</strong><span>Reverse-engineer Target ← Start</span></button>
      <button class="tool-tile" data-route="twins">${icon('split', 'icon-md tool-icon')}<strong>Twin Names Duel</strong><span>Side-by-side confused reaction pairs</span></button>
      <button class="tool-tile" data-route="wordswap">${icon('alert', 'icon-md tool-icon')}<strong>Word-Swap Traps</strong><span>Spot the 1 flipped exam word</span></button>
      <button class="tool-tile" data-route="quant">${icon('calc', 'icon-md tool-icon')}<strong>Quant &amp; Isomer Math</strong><span>DU, 2ⁿ/meso, Dumas, Kjeldahl, Carius</span></button>
      <button class="tool-tile" data-route="canvas">${icon('pen', 'icon-md tool-icon')}<strong>Skeletal Canvas</strong><span>Snap-to-grid SVG molecule builder</span></button>
      <button class="tool-tile" data-route="mock">${icon('target', 'icon-md tool-icon')}<strong>45-Q Hard Mock</strong><span>+4/−1, confidence tags &amp; blind-spots</span></button>
      <button class="tool-tile" data-route="rush" data-param="reagents">${icon('clock', 'icon-md tool-icon')}<strong>3-Min Boss Rush</strong><span>20 Reagents · 15 Tests · 10 Traps</span></button>
      <button class="tool-tile" data-route="vault">${icon('layers', 'icon-md tool-icon')}<strong>SM-2 Mistake Vault</strong><span>${dueCount} cards due for review</span></button>
      <button class="tool-tile" data-route="rubrics">${icon('book', 'icon-md tool-icon')}<strong>5-Mark Board Rubrics</strong><span>Step-wise marking checklists</span></button>
      <button class="tool-tile" data-route="print">${icon('printer', 'icon-md tool-icon')}<strong>A4 Print Sheets</strong><span>Spider-Web Cheat Sheets &amp; Mock PDF</span></button>
      <button class="tool-tile" data-route="voice">${icon('mic', 'icon-md tool-icon')}<strong>Voice Audio Recall</strong><span>Hands-free spoken flashcards</span></button>
      <button class="tool-tile" data-route="feynman">${icon('lightbulb', 'icon-md tool-icon')}<strong>Feynman: Teacher Ban Jao</strong><span>Explain "why?" aloud to Ma’am</span></button>
      <button class="tool-tile" data-route="quest-level4">${icon('flask', 'icon-md tool-icon')}<strong>POC Detective Lab</strong><span>Test-tube unknowns &amp; turbidity</span></button>
      <button class="tool-tile" data-route="stats">${icon('download', 'icon-md tool-icon')}<strong>Settings &amp; Backup</strong><span>Fonts, Ma’am voice &amp; JSON export</span></button>
    </div>
  `;

  document.getElementById('btn-warmup').onclick = () => navigate('warmup');
  document.getElementById('btn-open-alerts').onclick = () => openNotesDrawer(null, null);
  root.querySelectorAll('[data-open-chapter]').forEach((b) => b.onclick = () => navigate('chapter', b.dataset.openChapter));
  root.querySelectorAll('[data-route]').forEach((b) => b.onclick = () => navigate(b.dataset.route, b.dataset.param || null));
  animateStaggerCards('.chapter-card');
}

/* =====================================================================
   2. CHAPTER VIEW
   ===================================================================== */
function renderChapter(chapterId) {
  const ch = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
  const cards = getCardsByChapter(ch.id);
  const st = loadState();
  let filter = 'all';
  const cardTabs = {};

  const draw = () => {
    const shown = filter === 'all' ? cards : cards.filter((c) => c.syncTag === filter);
    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
        <button class="btn btn-sm" id="btn-back">${icon('arrowLeft', 'icon-xs')} Home</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" id="btn-ch-story">${icon('activity', 'icon-xs')} Auto-Story Mode</button>
          <button class="btn btn-sm" id="btn-ch-print">${icon('printer', 'icon-xs')} Print Sheet</button>
          <button class="btn btn-sm btn-primary" id="btn-ch-quiz">${icon('zap', 'icon-xs')} Practice (${cards.length})</button>
        </div>
      </div>

      <section class="card" style="margin-bottom:18px;">
        <div class="ch-unit">${ch.unit} · Class ${ch.classLevel}</div>
        <h1 style="font-size:24px;margin:4px 0 8px;">${ch.title}</h1>
        <p class="muted prose-block">${ch.description}</p>
      </section>

      <div class="chip-row" style="margin-bottom:16px;">
        ${[['all', `All (${cards.length})`], ['NCERT Core', 'Core'], ['Notes Extra / Trick', 'Extra Trick'], ['Conflict / Verify Alert', 'Trap Check']].map(([val, lbl]) => `
          <button class="chip ${filter === val ? 'active' : ''}" data-filter="${val}">${lbl}</button>
        `).join('')}
      </div>

      <div class="rxn-list" style="gap:16px;">
        ${shown.map((c) => {
          const tab = cardTabs[c.id] || 'overview';
          const preset = getLabPresetForCard(c);
          const panelHtml = tab === 'mechanism'
            ? `<p class="small prose-block muted">${c.mechanism}</p>`
            : tab === 'trap'
              ? `<div class="feedback-box ${c.trap ? 'error' : 'hint'}" style="margin-top:0;"><p class="small"><strong>Bawaal Trick:</strong> ${c.trick}</p>${c.trap ? `<p class="small" style="margin-top:6px;"><strong>Trap Alert:</strong> ${c.trap}</p>` : ''}</div>`
              : tab === 'notes'
                ? `<p class="small muted prose-block">${c.customNote || 'No personal note added yet — click Edit below to add your own trick or reminder.'}</p>`
                : `<div class="rxn-eq" style="margin:0;">
                     <strong>${c.substrate}</strong>
                     <div style="color:var(--teal);font-weight:700;margin:6px 0;">—[${c.reagent}]→</div>
                     <strong>${c.product}</strong>
                     ${c.condition ? `<div class="tiny muted" style="margin-top:6px;">Condition: ${c.condition}</div>` : ''}
                   </div>`;
          return `
            <article class="rxn-card">
              <div class="rxn-head">
                <h3 style="font-size:17px;">${c.name} ${c.isOverridden ? '<span class="pill pill-teal">Edited</span>' : ''}</h3>
                <span class="pill pill-neutral mono">${st.mastery[c.id] || 0}%</span>
              </div>

              <div class="rxn-stage">
                <div>
                  <div class="u-tabs" role="tablist">
                    ${[['overview', 'Overview'], ['mechanism', 'Mechanism'], ['trap', 'Trap & Trick'], ['notes', 'My Note']].map(([tk, tl]) => `
                      <button class="u-tab ${tab === tk ? 'active' : ''}" data-ctab="${c.id}:${tk}" role="tab">${tl}</button>
                    `).join('')}
                  </div>
                  ${panelHtml}
                </div>
                <div>${renderLabChamberSVG(preset, { compact: true, showMeta: false })}</div>
              </div>

              <div class="rxn-meta" style="justify-content:flex-end;gap:6px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
                <button class="btn btn-sm btn-ghost" data-speak="${c.id}">${icon('mic', 'icon-xs')} Speak</button>
                <button class="btn btn-sm btn-ghost" data-note="${c.id}">${icon('book', 'icon-xs')} 3-Layer Card</button>
                <button class="btn btn-sm btn-ghost" data-edit="${c.id}">${icon('edit', 'icon-xs')} Edit</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('btn-back').onclick = () => navigate('home');
    document.getElementById('btn-ch-story').onclick = () => navigate('story', ch.id);
    document.getElementById('btn-ch-print').onclick = () => printChapterCheatSheet(ch.id);
    document.getElementById('btn-ch-quiz').onclick = () => startQuizSession(cards.map((c) => buildQuestionFromCard(c, 'auto')), ch.title);
    root.querySelectorAll('[data-filter]').forEach((b) => b.onclick = () => { filter = b.dataset.filter; draw(); });
    root.querySelectorAll('[data-ctab]').forEach((b) => b.onclick = () => {
      const [cid, t] = b.dataset.ctab.split(':');
      cardTabs[cid] = t;
      draw();
    });
    root.querySelectorAll('[data-note]').forEach((b) => b.onclick = () => openNotesDrawer(b.dataset.note));
    root.querySelectorAll('[data-edit]').forEach((b) => b.onclick = () => openEditDrawer(b.dataset.edit));
    root.querySelectorAll('[data-speak]').forEach((b) => b.onclick = () => {
      const card = cards.find((x) => x.id === b.dataset.speak);
      if (card) speakAsMamDual({
        displayText: `${card.name}: ${card.substrate} with ${card.reagent} gives ${card.product}. ${card.trick}`,
        speakDevanagari: `${card.name}. ${card.substrate} और ${card.reagent} से मिलता है ${card.product}. trick है, ${card.trick}`,
        speakEnIN: `${card.name}. ${card.substrate} reacts with ${card.reagent} to give ${card.product}. Trick: ${card.trick}`
      }, 'explain');
    });
  };
  draw();
}

/* ---------- BONUS: CHAPTER AUTO-STORY MODE (GUIDED TOUR) ---------- */
function renderChapterStory(chapterId) {
  const ch = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
  const cards = getCardsByChapter(ch.id);
  let idx = 0;
  let playing = false;
  let narrate = true;

  const stopAuto = () => { if (storyTimer) { clearInterval(storyTimer); storyTimer = null; } playing = false; };
  const narrateCurrent = () => {
    if (!narrate) return;
    const c = cards[idx];
    speakAsMamDual({
      displayText: `${c.name}: ${c.trick}`,
      speakDevanagari: `${c.name}. ${c.substrate} और ${c.reagent} से बनता है ${c.product}. trick है, ${c.trick}`,
      speakEnIN: `${c.name}. ${c.substrate} with ${c.reagent} gives ${c.product}. ${c.trick}`
    }, 'explain');
  };

  const draw = () => {
    const c = cards[idx];
    const preset = getLabPresetForCard(c);
    const pct = Math.round(((idx + 1) / cards.length) * 100);
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="stry-back">${icon('arrowLeft', 'icon-xs')} Back to Chapter</button>
          <span class="pill pill-teal">Auto-Story · ${idx + 1}/${cards.length}</span>
        </div>
        <div class="story-progress"><div style="width:${pct}%;"></div></div>
        <h2 style="font-size:21px;margin-bottom:12px;">${c.name}</h2>
        <div class="rxn-stage">
          <div>
            <div class="rxn-eq" style="margin:0 0 12px;">
              <strong>${c.substrate}</strong>
              <div style="color:var(--teal);font-weight:700;margin:6px 0;">—[${c.reagent}]→</div>
              <strong>${c.product}</strong>
            </div>
            <p class="small prose-block muted">${c.mechanism}</p>
            <div class="feedback-box hint" style="margin-top:12px;"><p class="small"><strong>Bawaal Trick:</strong> ${c.trick}</p></div>
          </div>
          ${renderLabChamberSVG(preset, { compact: false, showMeta: true })}
        </div>
        ${renderMamFloatingBar()}
        <div class="cinema-controls">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" id="stry-prev" ${idx === 0 ? 'disabled' : ''}>Prev</button>
            <button class="btn btn-sm btn-primary" id="stry-play">${playing ? 'Pause Story' : 'Play Story'}</button>
            <button class="btn btn-sm" id="stry-next">${idx + 1 >= cards.length ? 'Restart' : 'Next'}</button>
          </div>
          <label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="stry-narrate" ${narrate ? 'checked' : ''} /> Ma’am Voice
          </label>
        </div>
      </div>
    `;
    document.getElementById('stry-back').onclick = () => { stopAuto(); navigate('chapter', ch.id); };
    document.getElementById('stry-prev').onclick = () => { stopAuto(); idx = Math.max(0, idx - 1); draw(); narrateCurrent(); };
    document.getElementById('stry-next').onclick = () => { stopAuto(); idx = (idx + 1) % cards.length; draw(); narrateCurrent(); };
    document.getElementById('stry-narrate').onchange = (e) => { narrate = e.target.checked; if (!narrate) stopMamSpeech(); };
    document.getElementById('mam-mute')?.addEventListener('click', () => stopMamSpeech());
    document.getElementById('mam-reexplain')?.addEventListener('click', () => mamReExplainCycle(c));
    document.getElementById('stry-play').onclick = () => {
      if (playing) { stopAuto(); draw(); return; }
      playing = true;
      narrateCurrent();
      draw();
      storyTimer = setInterval(() => {
        if (idx + 1 >= cards.length) { stopAuto(); draw(); toast('Chapter Story complete!'); return; }
        idx++;
        draw();
        narrateCurrent();
      }, 6500);
    };
  };
  draw();
}

/* ---------- "OBSERVATION SE PEHCHANO" LAB OBSERVATION FILTER ---------- */
function renderObservationFilter() {
  let tag = 'yellow';
  const draw = () => {
    const matches = LAB_PRESETS.filter((p) => p.obsTags && p.obsTags.includes(tag));
    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-sm" id="obs-home">${icon('arrowLeft', 'icon-xs')} Home</button>
        <h1 style="font-size:21px;">Observation Se Pehchano</h1>
        <span></span>
      </div>
      <section class="card" style="margin-bottom:16px;">
        <p class="small muted prose-block" style="margin-bottom:12px;">Click any lab observation below (ppt colour, gas bubbles, silver mirror, smell) to see every matching test &amp; live animated flask preview.</p>
        <div class="chip-row" style="margin:0;">
          ${OBSERVATION_FILTERS.map((f) => `<button class="chip ${tag === f.id ? 'active' : ''}" data-otag="${f.id}">${f.label}</button>`).join('')}
        </div>
      </section>
      <div class="chapter-grid">
        ${matches.map((p) => `
          <article class="card" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <h3 style="font-size:16.5px;">${p.name}</h3>
              ${p.pptLabel ? `<span class="pill pill-rose">${p.pptLabel}</span>` : p.gas ? `<span class="pill pill-teal">${p.gas}</span>` : ''}
            </div>
            ${renderLabChamberSVG(p, { compact: false, showMeta: true })}
            <p class="small muted prose-block">${p.obsText}</p>
          </article>
        `).join('')}
      </div>
    `;
    document.getElementById('obs-home').onclick = () => navigate('home');
    root.querySelectorAll('[data-otag]').forEach((b) => b.onclick = () => { tag = b.dataset.otag; draw(); });
  };
  draw();
}

/* =====================================================================
   3. SHARED FOCUS MODE QUIZ ENGINE (Hint-First Policy + Keyboard Dock)
   ===================================================================== */
function startQuizSession(questions, title = 'Practice Drill') {
  activeQuiz = {
    title,
    questions,
    idx: 0,
    hintsShown: 0,
    strikes: 0,
    shakeOpt: -1,
    confidence: 'Sure',
    selected: null,
    revealed: false,
    score: 0,
    correctCount: 0,
    wrongCount: 0
  };
  focusSecsLeft = 60;
  navigate('quiz');
}

function renderTimerRingSVG(secs, max = 60) {
  const r = 11;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, secs) / max);
  const cls = secs <= 15 ? 'danger' : secs <= 30 ? 'warn' : '';
  return `<span class="timer-ring-wrap" id="focus-timer-wrap" aria-label="Question timer">
    <svg class="timer-ring" viewBox="0 0 28 28">
      <circle class="bg" cx="14" cy="14" r="${r}"></circle>
      <circle class="fg ${cls}" id="focus-timer-arc" cx="14" cy="14" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
    </svg>
    <span id="focus-timer-num">${secs}s</span>
  </span>`;
}

function startFocusQuestionTimer() {
  if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
  const st = loadState();
  if (st.examMode !== 'neet') return;
  const circ = 2 * Math.PI * 11;
  focusTimer = setInterval(() => {
    focusSecsLeft = Math.max(0, focusSecsLeft - 1);
    const numEl = document.getElementById('focus-timer-num');
    const arcEl = document.getElementById('focus-timer-arc');
    if (numEl) numEl.textContent = `${focusSecsLeft}s`;
    if (arcEl) {
      arcEl.style.strokeDashoffset = (circ * (1 - focusSecsLeft / 60)).toFixed(1);
      arcEl.classList.remove('warn', 'danger');
      if (focusSecsLeft <= 15) arcEl.classList.add('danger');
      else if (focusSecsLeft <= 30) arcEl.classList.add('warn');
    }
    if (focusSecsLeft <= 0) { clearInterval(focusTimer); focusTimer = null; }
  }, 1000);
}

function renderFocusQuiz() {
  if (!activeQuiz || !activeQuiz.questions.length) return navigate('home');
  const q = activeQuiz.questions[activeQuiz.idx];
  const st = loadState();
  const pct = Math.round(((activeQuiz.idx + (activeQuiz.revealed ? 1 : 0)) / activeQuiz.questions.length) * 100);
  if (activeQuiz.idx >= activeQuiz.questions.length) return navigate('home');

  const smilesBlock = q.smiles
    ? `<div class="smiles-wrap">
        <canvas class="smiles-canvas" data-smiles="${q.smiles}" width="210" height="106"></canvas>
        <div class="smiles-fallback tiny muted mono">${q.smiles}</div>
      </div>`
    : '';

  root.innerHTML = `
    <div class="focus-card">
      <div class="focus-header">
        <div class="focus-title-group">
          <button class="btn btn-sm btn-ghost" id="q-exit">${icon('arrowLeft', 'icon-xs')} Exit</button>
          <span class="pill pill-teal">${q.format}</span>
          ${q.tier ? `<span class="pill pill-neutral tier-pill">${q.tier}</span>` : ''}
          ${q.isTrap && st.examMode === 'neet' ? `<span class="pill pill-rose trap-pulse">NCERT Trap</span>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          ${st.examMode === 'neet' ? renderTimerRingSVG(focusSecsLeft, 60) : ''}
          <span class="mono small muted">${activeQuiz.idx + 1}/${activeQuiz.questions.length} · ${st.examMode === 'neet' ? `${activeQuiz.score >= 0 ? '+' : ''}${activeQuiz.score}` : `${activeQuiz.correctCount} right`}</span>
        </div>
      </div>
      <div class="progress-track focus-progress"><div class="progress-fill" style="width:${pct}%;"></div></div>

      <div class="prompt-stem">${q.stem}</div>

      ${q.svgParams ? `<div class="svg-stage" style="flex-direction:column;gap:8px;">
        ${renderReactionStageSVG(activeQuiz.revealed && q.sourceCard ? { ...q.svgParams, reagent: q.sourceCard.reagent, product: q.sourceCard.product } : q.svgParams)}
        ${smilesBlock}
      </div>` : ''}

      <div class="chip-row" style="margin:6px 0 0;">
        <span class="tiny muted" style="align-self:center;font-weight:600;">Confidence:</span>
        ${['Sure', '50-50', 'Guess'].map((cf) => `<button class="chip ${activeQuiz.confidence === cf ? 'active' : ''}" data-qconf="${cf}" style="min-height:28px;font-size:11.5px;">${cf}</button>`).join('')}
      </div>

      <div class="options-grid" role="group" aria-label="Answer options">
        ${q.options.map((opt, i) => {
          let cls = 'opt-btn';
          if (activeQuiz.revealed) {
            if (i === q.answer) cls += ' correct';
            else if (i === activeQuiz.selected) cls += ' wrong';
          } else if (i === activeQuiz.selected) {
            cls += ' wrong';
          }
          if (i === activeQuiz.shakeOpt) cls += ' shake-wrong';
          return `<button class="${cls}" style="min-height:52px;" data-opt="${i}" ${activeQuiz.revealed ? 'disabled' : ''}>
            <span class="opt-key">${i + 1}</span>
            <span>${opt}</span>
          </button>`;
        }).join('')}
      </div>

      ${activeQuiz.hintsShown >= 1 && !activeQuiz.revealed ? `
        <div class="feedback-box hint">
          <div class="feedback-title">${icon('lightbulb', 'icon-xs')} Hint 1 (Reaction Type / Effect)</div>
          <p>${q.hint1}</p>
        </div>` : ''}
      ${activeQuiz.hintsShown >= 2 && !activeQuiz.revealed ? `
        <div class="feedback-box hint">
          <div class="feedback-title">${icon('alert', 'icon-xs')} Hint 2 (Intermediate / Exception Clue)</div>
          <p>${q.hint2}</p>
        </div>` : ''}

      ${activeQuiz.revealed ? `
        <div class="feedback-box ${activeQuiz.selected === q.answer ? 'correct' : 'error'}">
          <div class="feedback-title">${activeQuiz.selected === q.answer ? `${icon('check', 'icon-xs')} Correct (+4)` : `${icon('x', 'icon-xs')} Incorrect — Review Mechanism`}</div>
          <div class="rxn-stage" style="margin:8px 0 4px;">
            <div>
              <p class="small prose-block">${q.mechanism}</p>
              ${q.trick ? `<p class="small" style="margin-top:6px;"><strong>Bawaal Trick:</strong> ${q.trick}</p>` : ''}
              ${q.trap ? `<p class="small" style="margin-top:4px;color:var(--rose);"><strong>Trap Alert:</strong> ${q.trap}</p>` : ''}
            </div>
            ${q.sourceCard ? renderLabChamberSVG(getLabPresetForCard(q.sourceCard), { compact: true, showMeta: false }) : ''}
          </div>
        </div>
        ${q.cardId ? `
        <div class="sm2-row" aria-label="SM-2 Spaced Repetition Rating">
          <button class="sm2-btn again" data-sm2="1">Again<span>1d</span></button>
          <button class="sm2-btn hard" data-sm2="3">Hard<span>~2d</span></button>
          <button class="sm2-btn good" data-sm2="4">Good<span>6d</span></button>
          <button class="sm2-btn easy" data-sm2="5">Easy<span>8d+</span></button>
        </div>` : ''}
      ` : ''}

      <!-- Floating Strict Desi Ma'am Voice Bar -->
      ${renderMamFloatingBar()}

      <!-- Quiet Bottom Action Dock -->
      <div class="action-dock">
        <div class="dock-left">
          <button class="dock-btn" id="dock-hint">Hint <kbd>H</kbd></button>
          <button class="dock-btn" id="dock-fork">Fork <kbd>F</kbd></button>
          <button class="dock-btn" id="dock-energy">Energy/Stereo <kbd>E</kbd></button>
          <button class="dock-btn" id="dock-notes">Notes</button>
          ${q.sourceCard ? `<button class="dock-btn" id="dock-edit">Edit</button>` : ''}
        </div>
        <div class="dock-right">
          ${!activeQuiz.revealed ? `<button class="dock-btn" id="dock-reveal">Reveal <kbd>S</kbd></button>` : ''}
          <button class="btn btn-sm btn-primary" id="dock-next">${activeQuiz.idx + 1 >= activeQuiz.questions.length ? 'Finish' : 'Next'} <kbd style="background:transparent;border-color:currentColor;color:inherit;">N</kbd></button>
        </div>
      </div>
    </div>
  `;

  hydrateSmilesElements(root);
  if (!activeQuiz.revealed) startFocusQuestionTimer();
  activeQuiz.shakeOpt = -1;

  document.getElementById('q-exit').onclick = () => navigate('home');
  document.getElementById('dock-hint').onclick = () => { activeQuiz.hintsShown = Math.min(2, activeQuiz.hintsShown + 1); renderFocusQuiz(); };
  document.getElementById('dock-fork').onclick = () => { simState.tab = 'fork'; navigate('simulators'); };
  document.getElementById('dock-energy').onclick = () => { simState.tab = 'ea'; navigate('simulators'); };
  document.getElementById('dock-notes').onclick = () => openNotesDrawer(q.cardId, q.chapterId);
  if (q.sourceCard) document.getElementById('dock-edit').onclick = () => openEditDrawer(q.sourceCard.id);
  document.getElementById('mam-reexplain')?.addEventListener('click', () => mamReExplainCycle(q.sourceCard || null));
  document.getElementById('mam-mute')?.addEventListener('click', () => stopMamSpeech());
  root.querySelectorAll('[data-qconf]').forEach((b) => b.onclick = () => { activeQuiz.confidence = b.dataset.qconf; renderFocusQuiz(); });

  document.getElementById('dock-reveal')?.addEventListener('click', () => {
    activeQuiz.revealed = true;
    renderFocusQuiz();
  });

  document.getElementById('dock-next').onclick = () => {
    if (activeQuiz.idx + 1 >= activeQuiz.questions.length) {
      const perfect = activeQuiz.correctCount === activeQuiz.questions.length;
      if (perfect) fireVictoryConfetti();
      toast(`Session complete: ${activeQuiz.correctCount}/${activeQuiz.questions.length} correct!`);
      addXP(activeQuiz.correctCount * 10);
      activeQuiz = null;
      navigate('home');
    } else {
      activeQuiz.idx++;
      activeQuiz.hintsShown = 0;
      activeQuiz.strikes = 0;
      activeQuiz.selected = null;
      activeQuiz.revealed = false;
      focusSecsLeft = 60;
      renderFocusQuiz();
    }
  };

  root.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.onclick = () => {
      const i = Number(btn.dataset.opt);
      activeQuiz.selected = i;
      if (i === q.answer) {
        activeQuiz.revealed = true;
        activeQuiz.score += 4;
        activeQuiz.correctCount++;
        if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
        if (q.cardId) recordMastery(q.cardId, 18);
        addXP(12);
        mamPraise(q);
      } else {
        activeQuiz.strikes++;
        activeQuiz.shakeOpt = i;
        if (activeQuiz.strikes === 1) {
          activeQuiz.hintsShown = Math.max(activeQuiz.hintsShown, 1);
          mamReactStrike(1, q);
        } else if (activeQuiz.strikes === 2) {
          activeQuiz.hintsShown = 2;
          mamReactStrike(2, q);
        } else {
          activeQuiz.revealed = true;
          activeQuiz.score -= 1;
          activeQuiz.wrongCount++;
          if (focusTimer) { clearInterval(focusTimer); focusTimer = null; }
          if (q.cardId) {
            recordMastery(q.cardId, -6);
            logMistake(q.cardId, q.chapterId, q.format === 'Missing Reagent MCQ' ? 'Reagent Confusion' : 'Concept Gap');
            reviewSM2(q.cardId, 1);
          }
          mamReactStrike(3, q);
        }
      }
      renderFocusQuiz();
    };
  });

  root.querySelectorAll('[data-sm2]').forEach((btn) => {
    btn.onclick = () => {
      const entry = reviewSM2(q.cardId, Number(btn.dataset.sm2));
      toast(`SM-2 scheduled in ${entry.interval} day(s).`);
    };
  });
}

/* =====================================================================
   4. DAILY 5-MIN WARMUP
   ===================================================================== */
function renderWarmup() {
  const data = buildDailyWarmup();
  const qs = [
    ...data.dueQuestions,
    data.namedQuestion,
    {
      hash: `warm-ws:${data.wordSwap.id}`,
      format: 'Daily NCERT Word-Swap',
      cardId: data.wordSwap.id,
      chapterId: data.wordSwap.chapterId,
      syncTag: 'NCERT Core',
      citation: data.wordSwap.source,
      isTrap: true,
      stem: `True or False? "${data.wordSwap.statement}"`,
      options: ['TRUE — Exact NCERT statement', `FALSE — Should be "${data.wordSwap.rightWord}"`, 'Cannot be determined', 'Only valid in gas phase'],
      answer: 1,
      hint1: 'Watch for ONE flipped word in bold.',
      hint2: `Focus on "${data.wordSwap.wrongWord}".`,
      mechanism: data.wordSwap.explanation,
      trick: data.wordSwap.cloze,
      trap: data.wordSwap.source
    }
  ];
  const st = loadState();
  st.dailyWarmupDoneDate = todayISO();
  saveState(st);
  startQuizSession(qs, 'Daily 5-Min Warmup');
}

/* =====================================================================
   5. QUEST LEVELS 1–6
   ===================================================================== */
function renderLevel1IUPAC() {
  let idx = 0;
  let picked = null;
  let revealed = false;

  const draw = () => {
    const d = IUPAC_DRILLS[idx];
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <div class="focus-title-group">
            <button class="btn btn-sm btn-ghost" id="l1-home">${icon('arrowLeft', 'icon-xs')} Home</button>
            <span class="pill pill-teal">Level 1 · IUPAC &amp; Stereo Lab</span>
          </div>
          <span class="mono small muted">${idx + 1} / ${IUPAC_DRILLS.length}</span>
        </div>
        <div class="svg-stage" style="flex-direction:column;gap:8px;">
          <div class="mono" style="font-size:18px;font-weight:700;color:var(--text);">${d.formula}</div>
          <div class="tiny muted">Longest chain: <strong>${d.longestChain} C</strong> &nbsp;|&nbsp; Principal group: <strong>${d.principalGroup}</strong></div>
        </div>
        <div class="prompt-stem">Select the correct IUPAC name:</div>
        <div class="options-grid">
          ${d.options.map((o, i) => `
            <button class="opt-btn ${revealed ? (i === d.answer ? 'correct' : (i === picked ? 'wrong' : '')) : ''}" data-i="${i}" ${revealed ? 'disabled' : ''}>
              <span class="opt-key">${i + 1}</span><span>${o}</span>
            </button>
          `).join('')}
        </div>
        ${revealed ? `<div class="feedback-box ${picked === d.answer ? 'correct' : 'error'}"><p>${d.steps}</p></div>` : ''}
        <div class="action-dock">
          <button class="dock-btn" id="l1-flip">Stereo Tip: E/Z &amp; R/S</button>
          <button class="btn btn-sm btn-primary" id="l1-next">Next Drill</button>
        </div>
      </div>
    `;
    document.getElementById('l1-home').onclick = () => navigate('home');
    document.getElementById('l1-flip').onclick = () => toast('VD Sir Rule: Lowest CIP group Vertical → keep R/S; Horizontal → FLIP R↔S!');
    document.getElementById('l1-next').onclick = () => { idx = (idx + 1) % IUPAC_DRILLS.length; picked = null; revealed = false; draw(); };
    root.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => {
      picked = Number(b.dataset.i);
      revealed = true;
      if (picked === d.answer) addXP(10);
      draw();
    });
  };
  draw();
}

function renderLevel2GOC() {
  const pool = RANKING_POOLS[rankState.poolIdx];
  if (!rankState.order.length || rankState.orderPoolId !== pool.id) {
    rankState.order = [...pool.items].sort(() => Math.random() - 0.5);
    rankState.orderPoolId = pool.id;
    rankState.checked = false;
  }

  root.innerHTML = `
    <div class="focus-card">
      <div class="focus-header">
        <div class="focus-title-group">
          <button class="btn btn-sm btn-ghost" id="l2-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Level 2 · Stability / Strength Battle</span>
          <span class="pill pill-neutral">${pool.category}</span>
        </div>
        <select id="rank-select" class="btn btn-sm" style="max-width:220px;">
          ${RANKING_POOLS.map((p, i) => `<option value="${i}" ${i === rankState.poolIdx ? 'selected' : ''}>${p.title.replace(/<[^>]+>/g, '')}</option>`).join('')}
        </select>
      </div>
      <div class="prompt-stem">${pool.prompt}</div>
      <div class="citation">${pool.citation}</div>
      <div class="rank-list">
        ${rankState.order.map((item, i) => {
          const isCorrectPos = rankState.checked && item.id === pool.items[i].id;
          const isWrongPos = rankState.checked && !isCorrectPos;
          return `
            <div class="rank-item ${isCorrectPos ? 'correct' : isWrongPos ? 'wrong' : ''}">
              <div>
                <span class="opt-key" style="margin-right:8px;">${i + 1}</span>
                <strong>${item.label}</strong>
                ${rankState.checked ? `<div class="tiny muted" style="margin-left:34px;">${item.note}</div>` : ''}
              </div>
              <div class="rank-controls">
                <button class="btn btn-sm" data-move-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move up">↑</button>
                <button class="btn btn-sm" data-move-down="${i}" ${i === rankState.order.length - 1 ? 'disabled' : ''} aria-label="Move down">↓</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${rankState.checked ? `
        <div class="feedback-box ${rankState.order.every((it, i) => it.id === pool.items[i].id) ? 'correct' : 'hint'}">
          <p>${pool.explanation}</p>
        </div>
      ` : ''}
      <div class="action-dock">
        <button class="btn btn-sm" id="r-shuffle">${icon('shuffle', 'icon-xs')} Shuffle</button>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm" id="r-reveal">Show Answer</button>
          <button class="btn btn-sm btn-primary" id="r-check">Check Order</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('l2-home').onclick = () => navigate('home');
  document.getElementById('rank-select').onchange = (e) => { rankState.poolIdx = Number(e.target.value); rankState.order = []; renderLevel2GOC(); };
  document.getElementById('r-shuffle').onclick = () => { rankState.order = [...pool.items].sort(() => Math.random() - 0.5); rankState.checked = false; renderLevel2GOC(); };
  document.getElementById('r-reveal').onclick = () => { rankState.order = [...pool.items]; rankState.checked = true; renderLevel2GOC(); };
  document.getElementById('r-check').onclick = () => {
    rankState.checked = true;
    const allRight = rankState.order.every((it, i) => it.id === pool.items[i].id);
    if (allRight) { addXP(20); toast('Perfect ranking (+20 XP)!'); }
    renderLevel2GOC();
  };
  root.querySelectorAll('[data-move-up]').forEach((b) => b.onclick = () => {
    const i = Number(b.dataset.moveUp);
    if (i > 0) { [rankState.order[i - 1], rankState.order[i]] = [rankState.order[i], rankState.order[i - 1]]; rankState.checked = false; renderLevel2GOC(); }
  });
  root.querySelectorAll('[data-move-down]').forEach((b) => b.onclick = () => {
    const i = Number(b.dataset.moveDown);
    if (i < rankState.order.length - 1) { [rankState.order[i + 1], rankState.order[i]] = [rankState.order[i], rankState.order[i + 1]]; rankState.checked = false; renderLevel2GOC(); }
  });
}

let cinemaState = { idx: 0, step: 0, playing: false, speed: 1, narrate: true };

function renderLevel3Mechanisms() {
  const m = CINEMA_MECHANISMS[cinemaState.idx] || CINEMA_MECHANISMS[0];
  cinemaState.step = Math.min(cinemaState.step, m.steps.length - 1);
  const s = m.steps[cinemaState.step];

  const speakStep = () => {
    if (!cinemaState.narrate) return;
    speakAsMamDual({
      displayText: `${s.stage}: ${s.maam || s.caption}`,
      speakDevanagari: `${s.stage}. ${s.maam || s.caption}`,
      speakEnIN: `${s.stage}. ${s.caption}`
    }, s.trap ? 'warn' : 'explain');
  };

  const stopPlay = () => {
    if (cinemaTimer) { clearInterval(cinemaTimer); cinemaTimer = null; }
    cinemaState.playing = false;
  };

  root.innerHTML = `
    <div class="focus-card">
      <div class="focus-header">
        <div class="focus-title-group">
          <button class="btn btn-sm btn-ghost" id="m-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Mechanism Cinema · 18</span>
        </div>
        <select id="mech-sel" class="btn btn-sm" style="max-width:250px;">
          ${CINEMA_MECHANISMS.map((x, i) => `<option value="${i}" ${i === cinemaState.idx ? 'selected' : ''}>${i + 1}. ${x.title}</option>`).join('')}
        </select>
      </div>

      <h2 style="font-size:20px;margin-bottom:4px;">${m.title}</h2>
      <div class="small muted" style="margin-bottom:10px;"><strong>${s.stage}</strong> &nbsp;·&nbsp; Step ${cinemaState.step + 1} of ${m.steps.length}</div>

      <div class="svg-stage" style="flex-direction:column;padding:14px;">
        ${renderCinemaFrameSVG(s, cinemaState.speed)}
      </div>

      <input type="range" class="cinema-scrubber" id="cin-scrub" min="0" max="${Math.max(0, m.steps.length - 1)}" step="1" value="${cinemaState.step}" aria-label="Step Progress Scrubber" />

      <div class="sub-card" style="margin-top:8px;">
        <p class="small prose-block">${s.caption}</p>
      </div>

      <div class="cinema-controls">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-sm" id="cin-prev" ${cinemaState.step === 0 ? 'disabled' : ''}>Prev</button>
          <button class="btn btn-sm btn-primary" id="cin-play">${cinemaState.playing ? 'Pause' : 'Play'}</button>
          <button class="btn btn-sm" id="cin-next">${cinemaState.step + 1 < m.steps.length ? 'Next Step' : 'Next Mech'}</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          ${[0.5, 1, 2].map((sp) => `<button class="chip ${cinemaState.speed === sp ? 'active' : ''}" data-cinspeed="${sp}" style="min-height:28px;font-size:11.5px;">${sp}×</button>`).join('')}
          <label class="tiny" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;margin-left:4px;">
            <input type="checkbox" id="cin-narrate" ${cinemaState.narrate ? 'checked' : ''} /> Voice
          </label>
        </div>
      </div>

      ${renderMamFloatingBar()}
    </div>
  `;

  document.getElementById('m-home').onclick = () => { stopPlay(); navigate('home'); };
  document.getElementById('mech-sel').onchange = (e) => {
    stopPlay();
    cinemaState.idx = Number(e.target.value);
    cinemaState.step = 0;
    renderLevel3Mechanisms();
    const ns = CINEMA_MECHANISMS[cinemaState.idx].steps[0];
    if (cinemaState.narrate && ns) speakAsMamDual({ displayText: `${ns.stage}: ${ns.maam || ns.caption}`, speakDevanagari: `${ns.stage}. ${ns.maam || ns.caption}`, speakEnIN: `${ns.stage}. ${ns.caption}` }, ns.trap ? 'warn' : 'explain');
  };
  document.getElementById('cin-scrub').oninput = (e) => {
    stopPlay();
    cinemaState.step = Number(e.target.value);
    renderLevel3Mechanisms();
  };
  document.getElementById('cin-prev').onclick = () => {
    stopPlay();
    cinemaState.step = Math.max(0, cinemaState.step - 1);
    const ns = m.steps[cinemaState.step];
    renderLevel3Mechanisms();
    if (cinemaState.narrate && ns) speakAsMamDual({ displayText: `${ns.stage}: ${ns.maam || ns.caption}`, speakDevanagari: `${ns.stage}. ${ns.maam || ns.caption}`, speakEnIN: `${ns.stage}. ${ns.caption}` }, ns.trap ? 'warn' : 'explain');
  };
  document.getElementById('cin-next').onclick = () => {
    stopPlay();
    if (cinemaState.step + 1 < m.steps.length) cinemaState.step++;
    else { cinemaState.idx = (cinemaState.idx + 1) % CINEMA_MECHANISMS.length; cinemaState.step = 0; }
    const ns = CINEMA_MECHANISMS[cinemaState.idx].steps[cinemaState.step];
    renderLevel3Mechanisms();
    if (cinemaState.narrate && ns) speakAsMamDual({ displayText: `${ns.stage}: ${ns.maam || ns.caption}`, speakDevanagari: `${ns.stage}. ${ns.maam || ns.caption}`, speakEnIN: `${ns.stage}. ${ns.caption}` }, ns.trap ? 'warn' : 'explain');
  };
  document.getElementById('cin-play').onclick = () => {
    if (cinemaState.playing) { stopPlay(); renderLevel3Mechanisms(); return; }
    cinemaState.playing = true;
    speakStep();
    renderLevel3Mechanisms();
    const intervalMs = Math.round(4200 / cinemaState.speed);
    cinemaTimer = setInterval(() => {
      const curM = CINEMA_MECHANISMS[cinemaState.idx];
      if (cinemaState.step + 1 < curM.steps.length) {
        cinemaState.step++;
        renderLevel3Mechanisms();
        const ns = curM.steps[cinemaState.step];
        if (cinemaState.narrate && ns) speakAsMamDual({ displayText: `${ns.stage}: ${ns.maam || ns.caption}`, speakDevanagari: `${ns.stage}. ${ns.maam || ns.caption}`, speakEnIN: `${ns.stage}. ${ns.caption}` }, ns.trap ? 'warn' : 'explain');
      } else {
        stopPlay();
        renderLevel3Mechanisms();
        toast('Mechanism playback complete!');
      }
    }, intervalMs);
  };
  root.querySelectorAll('[data-cinspeed]').forEach((b) => b.onclick = () => {
    const keepStep = cinemaState.step;
    cinemaState.speed = Number(b.dataset.cinspeed);
    stopPlay();
    cinemaState.step = keepStep;
    renderLevel3Mechanisms();
  });
  document.getElementById('cin-narrate').onchange = (e) => {
    cinemaState.narrate = e.target.checked;
    if (!cinemaState.narrate) stopMamSpeech();
  };
  document.getElementById('mam-mute')?.addEventListener('click', () => stopMamSpeech());
  document.getElementById('mam-reexplain')?.addEventListener('click', () => mamReExplainCycle(null));
}

function renderLevel4POC() {
  const c = POC_CASES[pocState.caseIdx];
  const lastTube = Object.keys(pocState.used).slice(-1)[0];
  const activeRes = lastTube ? c.results[lastTube] : null;
  const activeTestMeta = POC_TESTS.find((t) => t.id === lastTube);

  root.innerHTML = `
    <div class="focus-card">
      <div class="focus-header">
        <div class="focus-title-group">
          <button class="btn btn-sm btn-ghost" id="p-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Level 4 · Virtual POC Detective Lab</span>
        </div>
        <span class="mono small muted">Case ${pocState.caseIdx + 1} / ${POC_CASES.length}</span>
      </div>
      <div class="sub-card" style="margin-bottom:14px;">
        <strong>Unknown Sample Clue:</strong> ${c.clue}
      </div>
      <div class="svg-stage" style="gap:24px;flex-wrap:wrap;">
        ${renderTestTubeSVG({
          liquidColor: activeTestMeta ? activeTestMeta.tubeColor : '#CBD5E1',
          pptColor: activeRes && activeRes.pos && activeTestMeta ? activeTestMeta.positiveHex : null,
          label: activeTestMeta ? activeTestMeta.name : 'Unknown',
          effervescence: lastTube === 'nahco3' && activeRes?.pos,
          mirror: lastTube === 'tollens' && activeRes?.pos
        })}
        <div style="max-width:340px;">
          <div class="tiny muted" style="text-transform:uppercase;font-weight:700;">Lab Observation</div>
          <p style="font-size:15px;margin-top:6px;">${activeRes ? activeRes.text : 'Click any reagent test tube below to run the test on your unknown sample.'}</p>
        </div>
      </div>

      <div class="tiny muted" style="margin-bottom:6px;font-weight:600;">REAGENT TEST RACK (Click to test):</div>
      <div class="tube-grid" style="margin-bottom:16px;">
        ${POC_TESTS.filter((t) => c.results[t.id] !== undefined).map((t) => {
          const r = pocState.used[t.id];
          return `<button class="tube-btn ${r ? 'used' : ''}" data-tube="${t.id}">
            <span class="pill ${r ? (r.pos ? 'pill-green' : 'pill-rose') : 'pill-neutral'}">${r ? (r.pos ? 'POS' : 'NEG') : 'RUN'}</span>
            <strong class="small">${t.name}</strong>
            <span class="tiny muted">${t.reagent}</span>
          </button>`;
        }).join('')}
      </div>

      <div class="prompt-stem">Deduce the unknown compound:</div>
      <div class="options-grid">
        ${c.options.map((opt, i) => `
          <button class="opt-btn ${pocState.guessed ? (opt === c.answer.split(' (')[0] || c.answer.startsWith(opt.split(' (')[0]) ? 'correct' : '') : ''}" data-guess="${opt}" ${pocState.guessed ? 'disabled' : ''}>
            <span class="opt-key">${i + 1}</span><span>${opt}</span>
          </button>
        `).join('')}
      </div>
      ${pocState.guessed ? `<div class="feedback-box correct"><p><strong>${c.answer}:</strong> ${c.explanation}</p></div>` : ''}
      <div class="action-dock">
        <button class="btn btn-sm" id="p-reset">Clear Rack</button>
        <button class="btn btn-sm btn-primary" id="p-next">Next Unknown Case</button>
      </div>
    </div>
  `;

  document.getElementById('p-home').onclick = () => navigate('home');
  document.getElementById('p-reset').onclick = () => { pocState.used = {}; pocState.guessed = false; renderLevel4POC(); };
  document.getElementById('p-next').onclick = () => { pocState = { caseIdx: (pocState.caseIdx + 1) % POC_CASES.length, used: {}, guessed: false }; renderLevel4POC(); };
  root.querySelectorAll('[data-tube]').forEach((b) => b.onclick = () => {
    const id = b.dataset.tube;
    pocState.used[id] = c.results[id];
    renderLevel4POC();
  });
  root.querySelectorAll('[data-guess]').forEach((b) => b.onclick = () => {
    pocState.guessed = true;
    const isHit = c.answer.toLowerCase().includes(b.dataset.guess.toLowerCase().split(' (')[0]);
    if (isHit) { addXP(20); toast('Case solved (+20 XP)!'); }
    else toast(`Correct compound: ${c.answer}`);
    renderLevel4POC();
  });
}

let activeRoadmap = null;
function renderLevel6Roadmap() {
  if (!activeRoadmap) activeRoadmap = generateRandomRoadmap(2, 4);
  const rm = activeRoadmap;
  let revealIdx = -1;

  const draw = () => {
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <div class="focus-title-group">
            <button class="btn btn-sm btn-ghost" id="rm-home">${icon('arrowLeft', 'icon-xs')} Home</button>
            <span class="pill pill-teal">Level 6 · Roadmap Boss Fight</span>
          </div>
          <span class="pill pill-amber">${rm.steps.length}-Step BFS Route</span>
        </div>
        <div class="prompt-stem">Convert <strong>${rm.start.label}</strong> (${rm.start.example}) → <strong>${rm.end.label}</strong> (${rm.end.example})</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin:18px 0;">
          ${rm.steps.map((step, i) => `
            <div class="sub-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div>
                <span class="pill pill-neutral mono">Step ${i + 1}</span>
                <strong style="margin-left:8px;">${step.fromNode.label}</strong>
                <span style="color:var(--teal);font-weight:700;margin:0 6px;">→</span>
                <strong>${revealIdx >= i ? step.toNode.label : (i === rm.steps.length - 1 ? step.toNode.label : '[ ? ]')}</strong>
              </div>
              <div class="small mono" style="color:${revealIdx >= i ? 'var(--teal)' : 'var(--muted)'};">
                ${revealIdx >= i ? `${step.reagent}` : 'Tap Reveal to inspect reagent'}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="action-dock">
          <button class="btn btn-sm" id="rm-step">Reveal Next Step</button>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm" id="rm-all">Reveal All</button>
            <button class="btn btn-sm btn-primary" id="rm-new">New Boss Fight</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('rm-home').onclick = () => navigate('home');
    document.getElementById('rm-step').onclick = () => { revealIdx = Math.min(rm.steps.length - 1, revealIdx + 1); draw(); };
    document.getElementById('rm-all').onclick = () => { revealIdx = rm.steps.length; addXP(10); draw(); };
    document.getElementById('rm-new').onclick = () => { activeRoadmap = generateRandomRoadmap(2, 4); revealIdx = -1; draw(); };
  };
  draw();
}

/* =====================================================================
   6. ALL 6 CONCEPT SIMULATORS
   ===================================================================== */
function renderSimulators() {
  const tabs = [
    ['ea', 'Ea Energy Curves'],
    ['fork', 'Reagent Fork View'],
    ['chemo', 'Chemo-Selectivity'],
    ['glow', 'Directing Glow & α-H'],
    ['stereo', 'Stereo Tracker'],
    ['3d', '3D Stereo Flip'],
    ['swipe', 'Before / After Swipe'],
    ['sliders', 'Property Sliders']
  ];

  let panel = '';
  if (simState.tab === 'ea') {
    const syncPct = simState.syncPct ?? 30;
    const syncData = renderReactionCoordSyncSVG(syncPct, simState.eaMode === 'sn2' ? 'sn2' : 'sn1');
    panel = `
      <div class="chip-row">
        ${[['sn1', 'SN1 (2-Peak)'], ['sn2', 'SN2 (1-Peak)'], ['eas', 'EAS o/p vs meta'], ['kcp-tcp', 'KCP vs TCP']].map(([id, lbl]) => `
          <button class="chip ${simState.eaMode === id ? 'active' : ''}" data-eamode="${id}">${lbl}</button>
        `).join('')}
      </div>
      <div class="svg-stage">${renderEnergyCurveSVG({ mode: simState.eaMode, subEffect: simState.eaSub, temp: simState.eaTemp })}</div>
      <div class="sub-card" style="margin:12px 0;">
        <div class="small" style="font-weight:700;margin-bottom:4px;">Reaction Coordinate Sync (0% → 100%)</div>
        <div class="svg-stage" style="min-height:165px;padding:10px;margin:8px 0;">${syncData.svg}</div>
        <input type="range" id="ea-sync" min="0" max="100" value="${syncPct}" style="width:100%;accent-color:var(--teal);" aria-label="Reaction coordinate progress" />
      </div>
      <div class="split-grid">
        <div class="sub-card">
          <div class="small" style="font-weight:600;margin-bottom:8px;">Substituent Electronic Effect</div>
          <div class="chip-row" style="margin:0;">
            ${[['edg', '+M / −OCH₃ / −CH₃'], ['neutral', 'Neutral (H)'], ['ewg', '−M / −NO₂']].map(([k, l]) => `
              <button class="chip ${simState.eaSub === k ? 'active' : ''}" data-easub="${k}">${l}</button>
            `).join('')}
          </div>
        </div>
        <div class="slider-row sub-card" style="margin:0;">
          <label><span>Temperature Control</span><span class="mono">${simState.eaTemp}°C</span></label>
          <input type="range" id="ea-temp" min="0" max="100" value="${simState.eaTemp}" />
        </div>
      </div>
    `;
  } else if (simState.tab === 'swipe') {
    const swipePresets = [
      { id: 'fehling', label: 'Fehling’s', before: 'Fehling A+B (Deep Blue Cu²⁺)', after: 'Brick-Red Cu₂O↓ Precipitate', reagent: 'Aliphatic RCHO, Δ' },
      { id: 'tollens', label: 'Tollens’', before: 'Clear [Ag(NH₃)₂]⁺ Solution', after: 'Shiny Metallic Silver Mirror', reagent: 'RCHO / ArCHO / HCOOH' },
      { id: 'br2water', label: 'Br₂ Water', before: 'Reddish-Brown Br₂ Water', after: 'Colourless (or White ppt for Phenol)', reagent: 'C=C / C≡C / Phenol' },
      { id: 'iodoform', label: 'Iodoform', before: 'Pale Yellow I₂ + aq. NaOH', after: 'Bright Yellow CHI₃↓ (Antiseptic)', reagent: 'CH₃CO– / CH₃CH(OH)–' },
      { id: 'lassaigne_ns', label: 'Lassaigne N+S', before: 'Amber FeCl₃ + Fusion Extract', after: 'Deep Blood-Red [Fe(SCN)]²⁺', reagent: 'N + S present together' }
    ];
    const sp = swipePresets[simState.swipeIdx || 0];
    const pct = simState.swipePct ?? 50;
    panel = `
      <div class="chip-row">
        ${swipePresets.map((x, i) => `<button class="chip ${i === (simState.swipeIdx || 0) ? 'active' : ''}" data-swidx="${i}">${x.label}</button>`).join('')}
      </div>
      <div class="swipe-box">
        <div class="swipe-layer swipe-before">
          <span class="pill pill-neutral">BEFORE REACTION</span>
          <h3 style="margin-top:8px;">${sp.before}</h3>
          <span class="tiny muted" style="margin-top:4px;">Reagent: ${sp.reagent}</span>
        </div>
        <div class="swipe-layer swipe-after" id="swipe-after-layer" style="clip-path:inset(0 0 0 ${100 - pct}%);">
          <span class="pill pill-green">AFTER REACTION</span>
          <h3 style="margin-top:8px;color:var(--teal);">${sp.after}</h3>
          <span class="tiny muted" style="margin-top:4px;">Drag divider left/right to compare</span>
        </div>
        <div class="swipe-handle" id="swipe-handle" style="left:${100 - pct}%;"></div>
      </div>
      <input type="range" class="swipe-range" id="swipe-slider" min="0" max="100" value="${pct}" aria-label="Before and after swipe divider" />
    `;
  } else if (simState.tab === 'fork') {
    const f = REAGENT_FORKS[simState.forkIdx];
    panel = `
      <div class="chip-row">
        ${REAGENT_FORKS.map((x, i) => `<button class="chip ${i === simState.forkIdx ? 'active' : ''}" data-fork="${i}">${x.title}</button>`).join('')}
      </div>
      <div class="sub-card" style="text-align:center;margin-bottom:14px;">
        <span class="tiny muted">CENTER SUBSTRATE</span>
        <h3 style="margin-top:4px;font-size:18px;">${f.substrate}</h3>
      </div>
      <div class="fork-grid">
        ${f.branches.map((b) => `
          <div class="sub-card">
            <span class="pill ${b.tag}" style="margin-bottom:8px;">${b.reagent}</span>
            <div style="font-weight:700;margin-bottom:4px;">→ ${b.product}</div>
            <div class="tiny muted">${b.rule}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (simState.tab === 'chemo') {
    const cs = CHEMO_SELECTIVITY_CASES[simState.chemoIdx];
    panel = `
      <div class="sub-card" style="text-align:center;margin-bottom:12px;">
        <div class="tiny muted">POLY-FUNCTIONAL MOLECULE</div>
        <div class="mono" style="font-size:18px;font-weight:700;margin:6px 0;">${cs.molecule}</div>
        <div class="ch-badges" style="justify-content:center;">${cs.groups.map((g) => `<span class="pill pill-neutral">${g}</span>`).join('')}</div>
        <div style="margin-top:10px;"><span class="pill pill-teal">Reagent: ${cs.reagent}</span></div>
      </div>
      <p class="prompt-stem">${cs.question}</p>
      <div class="options-grid">
        ${cs.options.map((o, i) => `<button class="opt-btn" data-csopt="${i}"><span class="opt-key">${i + 1}</span><span>${o}</span></button>`).join('')}
      </div>
      <div id="cs-feedback"></div>
      <div style="margin-top:12px;text-align:right;"><button class="btn btn-sm btn-primary" id="cs-next">Next Poly-Functional Case</button></div>
    `;
  } else if (simState.tab === 'glow') {
    const g = GLOW_BENZENES[simState.glowIdx];
    const ah = ALPHA_H_DRILLS[simState.alphaIdx % ALPHA_H_DRILLS.length];
    panel = `
      <div class="split-grid">
        <div class="sub-card">
          <div class="chip-row">${GLOW_BENZENES.map((b, i) => `<button class="chip ${i === simState.glowIdx ? 'active' : ''}" data-glow="${i}">${b.sub}</button>`).join('')}</div>
          <div class="svg-stage" style="min-height:190px;">${renderGlowPanelSVG(g)}</div>
          <strong>${g.name}</strong>
          <p class="small muted" style="margin-top:4px;">${g.note}</p>
        </div>
        <div class="sub-card">
          <span class="pill pill-amber">α-H Hyperconjugation Counter</span>
          <div class="mono" style="font-size:18px;font-weight:700;margin:14px 0;">${ah.species}</div>
          <div style="display:flex;gap:8px;">
            <input type="number" id="ah-input" placeholder="Enter α-H count" style="flex:1;padding:9px;border:1px solid var(--border);border-radius:8px;background:var(--surface);" />
            <button class="btn btn-sm btn-primary" id="ah-check">Check</button>
          </div>
          <div id="ah-fb" class="small" style="margin-top:10px;"></div>
          <button class="btn btn-sm" id="ah-next" style="margin-top:12px;">Next Species</button>
        </div>
      </div>
    `;
  } else if (simState.tab === 'stereo') {
    panel = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Reaction Type</th><th>Mechanism</th><th>Stereochemical Outcome</th><th>Optical Activity &amp; Chiral C</th></tr></thead>
          <tbody>
            ${STEREO_OUTCOMES.map((s) => `
              <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.mech}</td>
                <td><span class="pill pill-teal">${s.outcome}</span></td>
                <td>${s.optical}<br><small class="muted">${s.chiralChange}</small></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (simState.tab === '3d') {
    const model = STEREO_3D_MODELS[stereo3dState.idx];
    panel = `
      <div class="chip-row">
        ${STEREO_3D_MODELS.map((m, i) => `<button class="chip ${i === stereo3dState.idx ? 'active' : ''}" data-3dm="${i}">${m.title.split(' vs')[0]}</button>`).join('')}
      </div>
      <div class="sub-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div><strong>${model.title}</strong><div class="tiny muted">${model.note}</div></div>
          <button class="btn btn-sm ${stereo3dState.mirror ? 'btn-primary' : ''}" id="btn-3d-mirror">${stereo3dState.mirror ? 'Mirror Active (Inverted)' : 'Flip Mirror Image (Enantiomer)'}</button>
        </div>
      </div>
      <div id="mol3d-viewer" class="mol3d-box" style="display:flex;align-items:center;justify-content:center;">
        <span class="small muted">Lazy-loading 3Dmol.js v3.0.0 viewer…</span>
      </div>
      <div class="tiny muted" style="margin-top:8px;">3Dmol.js loads strictly when this tab opens so startup stays fast on 4 GB RAM devices. Drag to rotate, scroll to zoom.</div>
    `;
  } else {
    const tr = computePropertyTrends({ carbons: simState.carbons, branching: simState.branching, substituent: simState.propSub });
    panel = `
      <div class="split-grid" style="margin-bottom:16px;">
        <div class="sub-card">
          <div class="slider-row"><label><span>Chain Length (Carbons)</span><span class="mono">C${simState.carbons}</span></label><input type="range" id="sl-c" min="1" max="8" value="${simState.carbons}" /></div>
          <div class="slider-row"><label><span>Branching Level</span><span class="mono">${simState.branching}</span></label><input type="range" id="sl-b" min="0" max="3" value="${simState.branching}" /></div>
          <div class="chip-row" style="margin:6px 0 0;">
            ${['-H', '-NO2', '-CH3', '-OCH3'].map((s) => `<button class="chip ${simState.propSub === s ? 'active' : ''}" data-psub="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <div class="sub-card">
          <div class="tiny muted">SUBSTITUENT IMPACT (${tr.subLabel})</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;">
            <div><div class="kpi-val" style="font-size:18px;">${tr.phenolPka}</div><div class="tiny muted">Phenol pK<sub>a</sub></div></div>
            <div><div class="kpi-val" style="font-size:18px;">${tr.benzoicPka}</div><div class="tiny muted">Benzoic pK<sub>a</sub></div></div>
            <div><div class="kpi-val" style="font-size:18px;">${tr.dipoleD} D</div><div class="tiny muted">Dipole</div></div>
          </div>
          <div class="tiny muted" style="margin-top:12px;">Estimated Water Solubility Index: <strong>${tr.solubilityPct}%</strong></div>
          <div class="progress-track" style="margin-top:4px;"><div class="progress-fill" style="width:${tr.solubilityPct}%;"></div></div>
        </div>
      </div>
      <div class="sub-card">
        <div class="small" style="font-weight:700;margin-bottom:8px;">Simulated Boiling Point Comparison (K)</div>
        <div class="chart-box" id="prop-chart-wrap"><canvas id="prop-chart-canvas"></canvas></div>
        <div class="bar-chart" id="prop-chart-fallback">
          ${tr.bars.map((b) => `<div class="bar-row"><span>${b.label}</span><div class="bar-track"><div class="bar-fill ${b.cls}" style="width:${b.pct}%;"></div></div><span class="mono">${b.value} K</span></div>`).join('')}
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <button class="btn btn-sm" id="sim-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:20px;">Concept Simulators Lab</h1>
      <span></span>
    </div>
    <div class="tab-row">${tabs.map(([id, lbl]) => `<button class="chip ${simState.tab === id ? 'active' : ''}" data-simtab="${id}">${lbl}</button>`).join('')}</div>
    <section class="card">${panel}</section>
  `;

  if (simState.tab === 'sliders') {
    const tr = computePropertyTrends({ carbons: simState.carbons, branching: simState.branching, substituent: simState.propSub });
    const chartOk = renderBarChartJS('prop-chart-canvas', {
      labels: tr.bars.map((b) => b.label),
      values: tr.bars.map((b) => b.value),
      label: 'Boiling Point (K)',
      colors: ['#0F766E', '#B45309', '#0D9488', '#15803D']
    });
    if (chartOk) document.getElementById('prop-chart-fallback').style.display = 'none';
    else document.getElementById('prop-chart-wrap').style.display = 'none';
  }
  if (simState.tab === '3d') {
    const box = document.getElementById('mol3d-viewer');
    const model = STEREO_3D_MODELS[stereo3dState.idx];
    mount3DMolecule(box, model, stereo3dState.mirror).catch((err) => {
      if (box) box.innerHTML = `<div style="padding:18px;text-align:center;"><strong class="small">3D Offline Fallback</strong><div class="tiny muted" style="margin-top:4px;">${err.message}. Showing 2D reference rule: ${model.note}</div></div>`;
    });
    root.querySelectorAll('[data-3dm]').forEach((b) => b.onclick = () => { stereo3dState.idx = Number(b.dataset['3dm']); stereo3dState.mirror = false; renderSimulators(); });
    document.getElementById('btn-3d-mirror')?.addEventListener('click', () => { stereo3dState.mirror = !stereo3dState.mirror; renderSimulators(); });
  }

  document.getElementById('sim-home').onclick = () => navigate('home');
  root.querySelectorAll('[data-simtab]').forEach((b) => b.onclick = () => { simState.tab = b.dataset.simtab; renderSimulators(); });
  root.querySelectorAll('[data-eamode]').forEach((b) => b.onclick = () => { simState.eaMode = b.dataset.eamode; renderSimulators(); });
  root.querySelectorAll('[data-easub]').forEach((b) => b.onclick = () => { simState.eaSub = b.dataset.easub; renderSimulators(); });
  document.getElementById('ea-temp')?.addEventListener('input', (e) => { simState.eaTemp = Number(e.target.value); renderSimulators(); });
  document.getElementById('ea-sync')?.addEventListener('input', (e) => { simState.syncPct = Number(e.target.value); renderSimulators(); });
  root.querySelectorAll('[data-swidx]').forEach((b) => b.onclick = () => { simState.swipeIdx = Number(b.dataset.swidx); renderSimulators(); });
  document.getElementById('swipe-slider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    simState.swipePct = val;
    const layer = document.getElementById('swipe-after-layer');
    const handle = document.getElementById('swipe-handle');
    if (layer) layer.style.clipPath = `inset(0 0 0 ${100 - val}%)`;
    if (handle) handle.style.left = `${100 - val}%`;
  });
  root.querySelectorAll('[data-fork]').forEach((b) => b.onclick = () => { simState.forkIdx = Number(b.dataset.fork); renderSimulators(); });
  root.querySelectorAll('[data-glow]').forEach((b) => b.onclick = () => { simState.glowIdx = Number(b.dataset.glow); renderSimulators(); });
  root.querySelectorAll('[data-psub]').forEach((b) => b.onclick = () => { simState.propSub = b.dataset.psub; renderSimulators(); });
  document.getElementById('sl-c')?.addEventListener('input', (e) => { simState.carbons = Number(e.target.value); renderSimulators(); });
  document.getElementById('sl-b')?.addEventListener('input', (e) => { simState.branching = Number(e.target.value); renderSimulators(); });

  root.querySelectorAll('[data-csopt]').forEach((b) => b.onclick = () => {
    const cs = CHEMO_SELECTIVITY_CASES[simState.chemoIdx];
    const ok = Number(b.dataset.csopt) === cs.answer;
    if (ok) addXP(15);
    document.getElementById('cs-feedback').innerHTML = `<div class="feedback-box ${ok ? 'correct' : 'error'}"><p>${ok ? 'Correct! ' : 'Not quite. '}${cs.why}</p></div>`;
  });
  document.getElementById('cs-next')?.addEventListener('click', () => { simState.chemoIdx = (simState.chemoIdx + 1) % CHEMO_SELECTIVITY_CASES.length; renderSimulators(); });
  document.getElementById('ah-check')?.addEventListener('click', () => {
    const ah = ALPHA_H_DRILLS[simState.alphaIdx % ALPHA_H_DRILLS.length];
    const val = Number(document.getElementById('ah-input').value);
    const ok = val === ah.count;
    if (ok) addXP(10);
    document.getElementById('ah-fb').innerHTML = ok ? `<span style="color:var(--green);font-weight:700;">Correct (${ah.count} α-H)!</span> ${ah.note}` : `<span style="color:var(--rose);font-weight:700;">Expected ${ah.count} α-H.</span> ${ah.note}`;
  });
  document.getElementById('ah-next')?.addEventListener('click', () => { simState.alphaIdx++; renderSimulators(); });
}

/* =====================================================================
   7. CONVERSION MATRIX ("BATTLESHIP GRID") & RETROSYNTHESIS
   ===================================================================== */
function renderConversionMatrix() {
  const st = loadState();
  const doneCount = Object.keys(st.matrixDone || {}).length;
  const total = FG_NODES.length * (FG_NODES.length - 1);
  let activePath = null;

  const draw = () => {
    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <button class="btn btn-sm" id="mx-home">${icon('arrowLeft', 'icon-xs')} Home</button>
        <span class="pill pill-green">${doneCount} / ${total} cells conquered</span>
      </div>
      <section class="card" style="margin-bottom:14px;">
        <h1 style="font-size:20px;margin-bottom:4px;">9×9 Conversion Matrix ("Battleship Grid")</h1>
        <p class="small muted">Click any cell (Row = Start Group → Col = Target Group) to view the shortest BFS route and mark it conquered.</p>
      </section>
      ${activePath ? `
        <div class="card" style="margin-bottom:14px;border-color:var(--teal);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <h3>${activePath.from} → ${activePath.to} (${activePath.steps.length} step${activePath.steps.length > 1 ? 's' : ''})</h3>
            <button class="btn btn-sm btn-primary" id="mx-mark">${icon('check', 'icon-xs')} Mark Conquered</button>
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
            ${activePath.steps.map((s, i) => `<div class="small mono"><strong>${i + 1}.</strong> ${s.from} —[${s.reagent}]→ ${s.to} <span class="muted">(${s.note})</span></div>`).join('')}
          </div>
        </div>
      ` : ''}
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Start ↓ / Target →</th>${FG_NODES.map((n) => `<th>${n.label.split(' ')[0]}</th>`).join('')}</tr></thead>
          <tbody>
            ${FG_NODES.map((row) => `
              <tr>
                <th>${row.label}</th>
                ${FG_NODES.map((col) => {
                  if (row.id === col.id) return `<td class="matrix-cell diag">—</td>`;
                  const key = `${row.id}->${col.id}`;
                  const done = st.matrixDone[key];
                  const path = findShortestPath(row.id, col.id);
                  return `<td class="matrix-cell ${done ? 'done' : ''}" data-from="${row.id}" data-to="${col.id}">${done ? '✓' : `${path ? path.length : '?'} step`}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    document.getElementById('mx-home').onclick = () => navigate('home');
    root.querySelectorAll('[data-from]').forEach((td) => td.onclick = () => {
      const f = td.dataset.from;
      const t = td.dataset.to;
      const steps = findShortestPath(f, t) || [];
      activePath = { key: `${f}->${t}`, from: FG_NODES.find((x) => x.id === f).label, to: FG_NODES.find((x) => x.id === t).label, steps };
      draw();
    });
    document.getElementById('mx-mark')?.addEventListener('click', () => {
      st.matrixDone[activePath.key] = true;
      saveState(st);
      addXP(8);
      toast('Cell conquered (+8 XP)!');
      renderConversionMatrix();
    });
  };
  draw();
}

function renderRetrosynthesis() {
  let idx = 0;
  let step = 0;
  let done = false;
  const draw = () => {
    const rc = RETRO_CASES[idx];
    const stp = rc.stepsBack[step];
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="rt-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Retrosynthesis Lab (Reverse)</span>
        </div>
        <div class="sub-card" style="margin-bottom:14px;">
          <div class="tiny muted">FINAL TARGET PRODUCT ← DISCONNECT BACKWARDS</div>
          <h2 style="margin-top:4px;">${rc.target}</h2>
          <div class="small muted">Hint: Start from <strong>${rc.startHint}</strong></div>
        </div>
        <div class="prompt-stem">${stp.prompt}</div>
        <div class="options-grid">
          ${stp.options.map((o, i) => `<button class="opt-btn ${done ? (i === stp.answer ? 'correct' : '') : ''}" data-ropt="${i}" ${done ? 'disabled' : ''}><span class="opt-key">${i + 1}</span><span>${o}</span></button>`).join('')}
        </div>
        <div class="action-dock">
          <span class="small muted">Step ${step + 1} of ${rc.stepsBack.length}</span>
          <button class="btn btn-sm btn-primary" id="rt-next">${step + 1 < rc.stepsBack.length ? 'Next Back-Step' : 'Next Target'}</button>
        </div>
      </div>
    `;
    document.getElementById('rt-home').onclick = () => navigate('home');
    root.querySelectorAll('[data-ropt]').forEach((b) => b.onclick = () => {
      done = true;
      if (Number(b.dataset.ropt) === stp.answer) { addXP(15); toast('Clean disconnection (+15 XP)!'); }
      else toast('Check the correct reverse precursor highlighted in green.');
      draw();
    });
    document.getElementById('rt-next').onclick = () => {
      if (step + 1 < rc.stepsBack.length) step++;
      else { idx = (idx + 1) % RETRO_CASES.length; step = 0; }
      done = false;
      draw();
    };
  };
  draw();
}

/* =====================================================================
   8. TWIN NAMES DUEL, WORD-SWAP TRAINER & QUANTITATIVE ENGINE
   ===================================================================== */
function renderTwinDuel() {
  let idx = 0;
  let picked = null;
  const draw = () => {
    const t = TWIN_REACTIONS[idx];
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="tw-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Twin Names Clash Duel</span>
          <span class="mono small muted">${idx + 1} / ${TWIN_REACTIONS.length}</span>
        </div>
        <h2 style="margin-bottom:4px;">${t.title}</h2>
        <div class="citation" style="margin-bottom:14px;">${t.citation}</div>
        <div class="fork-grid" style="margin-bottom:16px;">
          ${t.members.map((m) => `
            <div class="sub-card">
              <strong>${m.name}</strong>
              <div class="pill pill-teal" style="margin:6px 0;">${m.medium}</div>
              <div class="small"><strong>Reagent:</strong> ${m.reagent}</div>
              <div class="small"><strong>Outcome:</strong> ${m.target}</div>
              <div class="tiny" style="color:var(--rose);margin-top:6px;">${m.watchOut}</div>
              <div class="tiny" style="color:var(--amber);margin-top:4px;">${m.hinglish}</div>
            </div>
          `).join('')}
        </div>
        <div class="prompt-stem">${t.duelQ.stem}</div>
        <div class="options-grid">
          ${t.duelQ.options.map((o, i) => `<button class="opt-btn ${picked !== null ? (i === t.duelQ.answer ? 'correct' : (i === picked ? 'wrong' : '')) : ''}" data-twopt="${i}" ${picked !== null ? 'disabled' : ''}><span class="opt-key">${i + 1}</span><span>${o}</span></button>`).join('')}
        </div>
        ${picked !== null ? `<div class="feedback-box ${picked === t.duelQ.answer ? 'correct' : 'error'}"><p>${t.duelQ.why}</p></div>` : ''}
        <div class="action-dock">
          <span></span>
          <button class="btn btn-sm btn-primary" id="tw-next">Next Twin Duel</button>
        </div>
      </div>
    `;
    document.getElementById('tw-home').onclick = () => navigate('home');
    root.querySelectorAll('[data-twopt]').forEach((b) => b.onclick = () => {
      picked = Number(b.dataset.twopt);
      if (picked === t.duelQ.answer) addXP(15);
      draw();
    });
    document.getElementById('tw-next').onclick = () => { idx = (idx + 1) % TWIN_REACTIONS.length; picked = null; draw(); };
  };
  draw();
}

function renderWordSwap() {
  let idx = 0;
  let mode = 'tf'; // 'tf' | 'cloze'
  let answered = false;
  let ok = false;
  const draw = () => {
    const w = WORD_SWAP_TRAPS[idx];
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="ws-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-rose trap-pulse">NCERT Word-Swap Trainer</span>
          <span class="mono small muted">${idx + 1} / ${WORD_SWAP_TRAPS.length}</span>
        </div>
        <div class="chip-row">
          <button class="chip ${mode === 'tf' ? 'active' : ''}" id="ws-tf">Spot Flipped Word</button>
          <button class="chip ${mode === 'cloze' ? 'active' : ''}" id="ws-cl">Cloze Blank Recall</button>
        </div>
        <div class="citation" style="margin-bottom:8px;">${w.source}</div>
        ${mode === 'tf' ? `
          <div class="sub-card" style="font-size:17px;line-height:1.55;margin-bottom:16px;">${w.statement}</div>
          <div class="split-grid">
            <button class="btn" id="ws-true" ${answered ? 'disabled' : ''}>TRUE (Exact NCERT)</button>
            <button class="btn btn-danger" id="ws-false" ${answered ? 'disabled' : ''}>FALSE (Word Flipped!)</button>
          </div>
        ` : `
          <div class="sub-card" style="font-size:17px;line-height:1.55;margin-bottom:12px;">${w.cloze}</div>
          <div style="display:flex;gap:8px;">
            <input id="ws-inp" placeholder="Type missing keyword(s)" style="flex:1;padding:11px;border:1px solid var(--border);border-radius:9px;background:var(--bg);" />
            <button class="btn btn-primary" id="ws-check">Verify</button>
          </div>
        `}
        ${answered ? `<div class="feedback-box ${ok ? 'correct' : 'hint'}">
          <p><strong>${ok ? 'Sharp Eye! ' : 'Fix: '}</strong>"<em>${w.wrongWord}</em>" → <strong>${w.rightWord}</strong></p>
          <p class="small" style="margin-top:4px;">${w.explanation}</p>
        </div>` : ''}
        <div class="action-dock">
          <span></span>
          <button class="btn btn-sm btn-primary" id="ws-next">Next Trap Line</button>
        </div>
      </div>
    `;
    document.getElementById('ws-home').onclick = () => navigate('home');
    document.getElementById('ws-tf').onclick = () => { mode = 'tf'; answered = false; draw(); };
    document.getElementById('ws-cl').onclick = () => { mode = 'cloze'; answered = false; draw(); };
    document.getElementById('ws-true')?.addEventListener('click', () => { answered = true; ok = false; draw(); });
    document.getElementById('ws-false')?.addEventListener('click', () => { answered = true; ok = true; addXP(12); draw(); });
    document.getElementById('ws-check')?.addEventListener('click', () => {
      const v = document.getElementById('ws-inp').value.toLowerCase();
      ok = w.clozeAns.toLowerCase().split(',')[0].trim().split(' ').some((tok) => tok.length > 2 && v.includes(tok));
      answered = true;
      if (ok) addXP(12);
      draw();
    });
    document.getElementById('ws-next').onclick = () => { idx = (idx + 1) % WORD_SWAP_TRAPS.length; answered = false; draw(); };
  };
  draw();
}

function renderQuantEngine() {
  let kind = 'random';
  let prob = generateQuantProblem(kind);
  let feedback = '';
  const draw = () => {
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="qt-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Quantitative &amp; Isomer Math</span>
        </div>
        <div class="chip-row">
          ${[['random', 'Mixed'], ['du', 'DU / DBE'], ['stereo', 'Stereoisomers'], ['dumas', 'Dumas %N'], ['kjeldahl', 'Kjeldahl %N'], ['carius_cl', 'Carius %Cl'], ['carius_s', 'Carius %S'], ['carius_p', 'Carius %P']].map(([k, l]) => `
            <button class="chip ${kind === k ? 'active' : ''}" data-qk="${k}">${l}</button>
          `).join('')}
        </div>
        <div class="sub-card" style="margin-bottom:14px;">
          <span class="pill pill-amber">${prob.type}</span>
          <div class="prompt-stem" style="margin-top:8px;">${prob.prompt}</div>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <input type="number" step="0.01" id="qt-inp" placeholder="Enter value ${prob.unit ? `(${prob.unit})` : ''}" style="flex:1;padding:11px;border:1px solid var(--border);border-radius:9px;background:var(--surface);" />
            <button class="btn btn-primary" id="qt-check">Check</button>
          </div>
          ${feedback}
        </div>
        <div class="action-dock">
          <button class="dock-btn" id="qt-steps">Show Solution</button>
          <button class="btn btn-sm btn-primary" id="qt-new">${icon('shuffle', 'icon-xs')} Generate New Sum</button>
        </div>
        <details style="margin-top:14px;">
          <summary class="small" style="cursor:pointer;font-weight:600;color:var(--teal);">Formula Sheet (Unit 13 &amp; DU)</summary>
          <div style="margin-top:8px;display:grid;gap:8px;">
            ${Object.values(QUANT_TEMPLATES).map((f) => `<div class="sub-card"><strong class="small">${f.title}</strong><div class="mono tiny" style="margin:3px 0;">${f.formula}</div><div class="tiny muted">${f.note}</div></div>`).join('')}
          </div>
        </details>
      </div>
    `;
    document.getElementById('qt-home').onclick = () => navigate('home');
    root.querySelectorAll('[data-qk]').forEach((b) => b.onclick = () => { kind = b.dataset.qk; prob = generateQuantProblem(kind); feedback = ''; draw(); });
    document.getElementById('qt-new').onclick = () => { prob = generateQuantProblem(kind); feedback = ''; draw(); };
    document.getElementById('qt-steps').onclick = () => {
      feedback = `<div class="feedback-box hint">${prob.steps.map((s) => `<div class="small">${s}</div>`).join('')}</div>`;
      draw();
    };
    document.getElementById('qt-check').onclick = () => {
      const val = parseFloat(document.getElementById('qt-inp').value);
      const ok = !Number.isNaN(val) && Math.abs(val - prob.answer) <= prob.tolerance;
      if (ok) addXP(15);
      feedback = `<div class="feedback-box ${ok ? 'correct' : 'error'}"><strong>${ok ? 'Exact Match! ' : `Expected ~${prob.answer}${prob.unit}. `}</strong>${prob.steps.map((s) => `<div class="small">${s}</div>`).join('')}</div>`;
      draw();
    };
  };
  draw();
}

/* =====================================================================
   9. SNAP-TO-CARBON SKELETAL DRAWING CANVAS
   ===================================================================== */
function renderSkeletalCanvas() {
  const ch = SKELETAL_CHALLENGES[skeletalState.challengeIdx];
  const palette = [
    ['benzene', 'Benzene Ring'], ['single', 'C–C Single'], ['double', 'C=C Double'], ['triple', 'C≡C Triple'],
    ['OH', '–OH'], ['CHO', '–CHO'], ['COOH', '–COOH'], ['NH2', '–NH₂'], ['Br', '–Br'], ['NO2', '–NO₂']
  ];

  const svgItems = skeletalState.stamps.map((s) => {
    if (s.type === 'benzene') return renderBenzeneSVG({ cx: s.x, cy: s.y, r: 34 });
    if (s.type === 'single') return `<line x1="${s.x - 24}" y1="${s.y + 10}" x2="${s.x + 24}" y2="${s.y - 10}" stroke="currentColor" stroke-width="2.4"/>`;
    if (s.type === 'double') return `<line x1="${s.x - 24}" y1="${s.y + 7}" x2="${s.x + 24}" y2="${s.y - 13}" stroke="currentColor" stroke-width="2"/><line x1="${s.x - 24}" y1="${s.y + 13}" x2="${s.x + 24}" y2="${s.y - 7}" stroke="currentColor" stroke-width="2"/>`;
    if (s.type === 'triple') return `<line x1="${s.x - 24}" y1="${s.y - 6}" x2="${s.x + 24}" y2="${s.y - 6}" stroke="currentColor" stroke-width="1.8"/><line x1="${s.x - 24}" y1="${s.y}" x2="${s.x + 24}" y2="${s.y}" stroke="currentColor" stroke-width="1.8"/><line x1="${s.x - 24}" y1="${s.y + 6}" x2="${s.x + 24}" y2="${s.y + 6}" stroke="currentColor" stroke-width="1.8"/>`;
    return `<circle cx="${s.x}" cy="${s.y}" r="18" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.6"/><text x="${s.x}" y="${s.y + 4}" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="700" fill="var(--teal)">–${s.type}</text>`;
  }).join('');

  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <button class="btn btn-sm" id="sk-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:20px;">Snap-to-Carbon Skeletal Canvas</h1>
      <span></span>
    </div>
    <section class="card">
      <div class="sub-card" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div><strong>Target: ${ch.name}</strong><div class="tiny muted">${ch.tip}</div></div>
        <button class="btn btn-sm" id="sk-next-t">Next Target</button>
      </div>
      <div class="canvas-palette">
        ${palette.map(([id, lbl]) => `<button class="chip ${skeletalState.tool === id ? 'active' : ''}" data-sktool="${id}">${lbl}</button>`).join('')}
      </div>
      <svg id="sk-svg" class="skeletal-canvas" viewBox="0 0 700 290" aria-label="Skeletal canvas">${svgItems}</svg>
      <div class="action-dock">
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm" id="sk-undo">Undo</button>
          <button class="btn btn-sm btn-danger" id="sk-clear">Clear</button>
        </div>
        <button class="btn btn-sm btn-primary" id="sk-verify">Verify Structure</button>
      </div>
    </section>
  `;
  document.getElementById('sk-home').onclick = () => navigate('home');
  root.querySelectorAll('[data-sktool]').forEach((b) => b.onclick = () => { skeletalState.tool = b.dataset.sktool; renderSkeletalCanvas(); });
  document.getElementById('sk-undo').onclick = () => { skeletalState.stamps.pop(); renderSkeletalCanvas(); };
  document.getElementById('sk-clear').onclick = () => { skeletalState.stamps = []; renderSkeletalCanvas(); };
  document.getElementById('sk-next-t').onclick = () => { skeletalState.challengeIdx = (skeletalState.challengeIdx + 1) % SKELETAL_CHALLENGES.length; skeletalState.stamps = []; renderSkeletalCanvas(); };
  document.getElementById('sk-svg').onclick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 700 / 24) * 24;
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 290 / 24) * 24;
    skeletalState.stamps.push({ type: skeletalState.tool, x, y });
    renderSkeletalCanvas();
  };
  document.getElementById('sk-verify').onclick = () => {
    const counts = {};
    skeletalState.stamps.forEach((s) => { counts[s.type] = (counts[s.type] || 0) + 1; });
    const ok = Object.entries(ch.req).every(([k, v]) => (counts[k] || 0) >= v);
    if (ok) { addXP(15); toast(`Verified ${ch.name} (+15 XP)!`); }
    else toast(`Missing required groups for ${ch.name}. Check tip above!`);
  };
}

/* =====================================================================
   10. 45-Q HARD MOCK (+4/-1, CONFIDENCE TAG, BLIND-SPOT MATRIX)
   ===================================================================== */
function renderMock45() {
  if (!mockState) {
    mockState = {
      questions: buildMockTest45(),
      idx: 0,
      log: [],
      qStart: Date.now(),
      confidence: 'Sure',
      finished: false
    };
  }
  if (mockState.finished) {
    const res = computeBlindSpotMatrix(mockState.log);
    const st = loadState();
    st.mockHistory.unshift({ date: todayISO(), score: res.score, max: res.max, right: res.right, wrong: res.wrong });
    saveState(st);
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header"><h2>45-Question Hard Mock Report</h2><button class="btn btn-sm" id="mk-home">Home</button></div>
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-val">${res.score}/${res.max}</div><div class="kpi-lbl">NEET Score (+4/−1)</div></div>
          <div class="kpi-card"><div class="kpi-val" style="color:var(--green);">${res.right}</div><div class="kpi-lbl">Correct</div></div>
          <div class="kpi-card"><div class="kpi-val" style="color:var(--rose);">${res.wrong}</div><div class="kpi-lbl">Wrong</div></div>
          <div class="kpi-card"><div class="kpi-val" style="color:var(--muted);">${res.skipped}</div><div class="kpi-lbl">Skipped</div></div>
        </div>
        <h3 style="margin:14px 0 8px;">Blind-Spot Matrix</h3>
        <div class="chart-box" id="blindspot-chart-wrap" style="height:220px;"><canvas id="blindspot-chart-canvas"></canvas></div>
        <div class="bar-chart" id="blindspot-fallback">
          ${Object.entries(res.gaps).map(([k, v]) => `<div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill rose" style="width:${Math.min(100, v * 12)}%;"></div></div><span class="mono">${v}</span></div>`).join('')}
        </div>
        <button class="btn btn-primary btn-block" id="mk-restart" style="margin-top:16px;">Start Fresh 45-Q Mock</button>
      </div>
    `;
    const ok = renderBarChartJS('blindspot-chart-canvas', {
      labels: Object.keys(res.gaps).map((g) => g.split(' ')[0]),
      values: Object.values(res.gaps),
      label: 'Mistake Count',
      colors: ['#BE123C', '#B45309', '#0F766E', '#64748B', '#DC2626']
    });
    if (ok) document.getElementById('blindspot-fallback').style.display = 'none';
    else document.getElementById('blindspot-chart-wrap').style.display = 'none';
    if (res.score >= res.max * 0.7) fireVictoryConfetti();
    document.getElementById('mk-home').onclick = () => { mockState = null; navigate('home'); };
    document.getElementById('mk-restart').onclick = () => { mockState = null; renderMock45(); };
    return;
  }

  const q = mockState.questions[mockState.idx];
  root.innerHTML = `
    <div class="focus-card">
      <div class="focus-header">
        <button class="btn btn-sm btn-ghost" id="mk-quit">${icon('arrowLeft', 'icon-xs')} End Test</button>
        <span class="pill pill-rose">45-Q Hard Mock (+4 / −1)</span>
        <span class="mono small">Q${mockState.idx + 1}/45</span>
      </div>
      <div class="progress-track focus-progress"><div class="progress-fill" style="width:${Math.round((mockState.idx / 45) * 100)}%;"></div></div>
      <div class="pill pill-neutral" style="margin-bottom:8px;">${q.format}</div>
      <div class="prompt-stem">${q.stem}</div>
      <div class="chip-row" style="margin-top:10px;">
        <span class="tiny muted" style="align-self:center;font-weight:600;">Confidence:</span>
        ${['Sure', '50-50', 'Guess'].map((c) => `<button class="chip ${mockState.confidence === c ? 'active' : ''}" data-conf="${c}">${c}</button>`).join('')}
      </div>
      <div class="options-grid">
        ${q.options.map((opt, i) => `<button class="opt-btn" data-mopt="${i}"><span class="opt-key">${i + 1}</span><span>${opt}</span></button>`).join('')}
      </div>
      <div class="action-dock">
        <button class="btn btn-sm" id="mk-skip">Skip (0 Marks)</button>
        <button class="btn btn-sm btn-danger" id="mk-finish">Submit &amp; View Blind-Spots</button>
      </div>
    </div>
  `;
  document.getElementById('mk-quit').onclick = () => { mockState = null; navigate('home'); };
  document.getElementById('mk-finish').onclick = () => { mockState.finished = true; renderMock45(); };
  root.querySelectorAll('[data-conf]').forEach((b) => b.onclick = () => { mockState.confidence = b.dataset.conf; renderMock45(); });
  document.getElementById('mk-skip').onclick = () => {
    mockState.log.push({ q, selected: null, correct: false, confidence: mockState.confidence, timeSec: Math.round((Date.now() - mockState.qStart) / 1000) });
    if (++mockState.idx >= mockState.questions.length) mockState.finished = true;
    mockState.qStart = Date.now();
    renderMock45();
  };
  root.querySelectorAll('[data-mopt]').forEach((b) => b.onclick = () => {
    const sel = Number(b.dataset.mopt);
    mockState.log.push({ q, selected: sel, correct: sel === q.answer, confidence: mockState.confidence, timeSec: Math.round((Date.now() - mockState.qStart) / 1000) });
    if (++mockState.idx >= mockState.questions.length) mockState.finished = true;
    mockState.qStart = Date.now();
    renderMock45();
  });
}

/* =====================================================================
   11. 3-MINUTE BOSS RUSH, SM-2 VAULT, VOICE, RUBRICS, PRINT & BACKUP
   ===================================================================== */
function renderBossRush(mode) {
  const qs = buildBossRush(mode);
  let idx = 0;
  let score = 0;
  let secs = 180;
  const draw = () => {
    if (idx >= qs.length || secs <= 0) {
      if (rushTimer) { clearInterval(rushTimer); rushTimer = null; }
      addXP(score * 5);
      root.innerHTML = `<div class="focus-card" style="text-align:center;">
        <h2>Boss Rush Complete!</h2>
        <div class="kpi-val" style="font-size:36px;margin:12px 0;">${score} / ${qs.length}</div>
        <button class="btn btn-primary" id="br-back">Back Home</button>
      </div>`;
      document.getElementById('br-back').onclick = () => navigate('home');
      return;
    }
    const q = qs[idx];
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <div style="display:flex;gap:6px;">
            ${[['reagents', '20 Reagents'], ['tests', '15 Tests'], ['traps', '10 Traps']].map(([m, l]) => `<button class="chip ${mode === m ? 'active' : ''}" data-brm="${m}">${l}</button>`).join('')}
          </div>
          <span class="pill pill-rose mono" id="br-clock">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</span>
        </div>
        <div class="prompt-stem">${q.stem}</div>
        <div class="options-grid">
          ${q.options.map((o, i) => `<button class="opt-btn" data-bropt="${i}"><span class="opt-key">${i + 1}</span><span>${o}</span></button>`).join('')}
        </div>
        <div class="action-dock"><button class="btn btn-sm" id="br-exit">Exit</button><span class="mono small">Score: ${score} · Q${idx + 1}/${qs.length}</span></div>
      </div>
    `;
    document.getElementById('br-exit').onclick = () => navigate('home');
    root.querySelectorAll('[data-brm]').forEach((b) => b.onclick = () => navigate('rush', b.dataset.brm));
    root.querySelectorAll('[data-bropt]').forEach((b) => b.onclick = () => {
      if (Number(b.dataset.bropt) === q.answer) score++;
      idx++;
      draw();
    });
  };
  if (rushTimer) clearInterval(rushTimer);
  rushTimer = setInterval(() => {
    secs--;
    const el = document.getElementById('br-clock');
    if (el) el.textContent = `${Math.floor(Math.max(0, secs) / 60)}:${String(Math.max(0, secs) % 60).padStart(2, '0')}`;
    if (secs <= 0) draw();
  }, 1000);
  draw();
}

function renderSM2Vault() {
  const due = getDueCards(30);
  const st = loadState();
  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <button class="btn btn-sm" id="v-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:20px;">SM-2 Mistake Vault</h1>
      <button class="btn btn-sm btn-primary" id="v-drill" ${due.length ? '' : 'disabled'}>Review Due (${due.length})</button>
    </div>
    <section class="card">
      ${due.length === 0
        ? `<p class="muted">Zero cards overdue today! Complete quizzes or the 45-Q Mock to schedule tough reactions via SM-2 spaced repetition.</p>`
        : `<div class="rxn-list">${due.map((c) => `<div class="sub-card"><strong>${c.name}</strong><div class="tiny muted">${c.reagent} → ${c.product}</div></div>`).join('')}</div>`}
      <h3 style="margin:20px 0 10px;">Recent Mistake Log (${st.wrongLog.length})</h3>
      ${st.wrongLog.slice(0, 12).map((w) => `<div class="rubric-item"><span>${w.cardId}</span><span class="pill pill-rose">${w.reason}</span></div>`).join('') || '<p class="small muted">No mistakes recorded yet.</p>'}
    </section>
  `;
  document.getElementById('v-home').onclick = () => navigate('home');
  document.getElementById('v-drill')?.addEventListener('click', () => startQuizSession(due.map((c) => buildQuestionFromCard(c, 'auto')), 'SM-2 Review'));
}

function renderVoiceRecall() {
  const cards = getAllCards();
  let idx = 0;
  let shown = false;
  const draw = () => {
    const c = cards[idx];
    root.innerHTML = `
      <div class="focus-card" style="text-align:center;">
        <div class="focus-header">
          <button class="btn btn-sm btn-ghost" id="vc-home">${icon('arrowLeft', 'icon-xs')} Home</button>
          <span class="pill pill-teal">Hands-Free Voice Audio Recall</span>
        </div>
        <div class="sub-card" style="padding:28px 18px;margin:16px 0;">
          <div class="tiny muted">${c.chapterId.toUpperCase()} · ${c.name}</div>
          <h2 style="margin:12px 0;font-size:20px;">${c.substrate} + ${c.reagent} → ?</h2>
          ${shown ? `<div class="feedback-box correct" style="text-align:left;"><p><strong>Product:</strong> ${c.product}</p><p class="small" style="margin-top:4px;"><strong>Trick:</strong> ${c.trick}</p></div>` : '<p class="small muted">Tap Reveal (or S) after thinking aloud</p>'}
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn" id="vc-speak">${icon('mic', 'icon-sm')} Read Prompt</button>
          <button class="btn btn-primary" id="vc-reveal">${shown ? 'Hide' : 'Reveal Answer'}</button>
          <button class="btn" id="vc-next">Next Card</button>
        </div>
      </div>
    `;
    document.getElementById('vc-home').onclick = () => navigate('home');
    document.getElementById('vc-speak').onclick = () => {
      const ok = speakText(`${c.name}. What does ${c.substrate} with ${c.reagent} give? ${shown ? `Answer: ${c.product}. ${c.trick}` : ''}`);
      if (!ok) toast('Web Speech API not supported in this browser.');
    };
    document.getElementById('vc-reveal').onclick = () => { shown = !shown; draw(); };
    document.getElementById('vc-next').onclick = () => { idx = (idx + 1) % cards.length; shown = false; draw(); };
  };
  draw();
}

function renderFeynmanDrill() {
  const fp = FEYNMAN_PROMPTS[feynmanState.idx];
  const st = loadState();
  const draw = () => {
    const res = feynmanState.result;
    root.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <div class="focus-title-group">
            <button class="btn btn-sm btn-ghost" id="fy-home">${icon('arrowLeft', 'icon-xs')} Home</button>
            <span class="pill pill-amber">Feynman · Teacher Ban Jao</span>
          </div>
          <span class="mono small muted">${feynmanState.idx + 1} / ${FEYNMAN_PROMPTS.length}</span>
        </div>
        <div class="sub-card" style="margin-bottom:14px;">
          <div class="tiny muted">EXPLAIN "WHY?" IN YOUR OWN WORDS (English or Hinglish):</div>
          <h2 style="margin-top:6px;font-size:18px;">${fp.topic}</h2>
        </div>
        <div class="field">
          <label>Your 1–2 line explanation</label>
          <textarea id="fy-inp" placeholder="Type your reason (e.g., lone pair resonance, partial double bond, sp2 C, 623 K...)">${feynmanState.text}</textarea>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <button class="btn btn-sm" id="fy-mic">${icon('mic', 'icon-xs')} Speak Answer</button>
          <button class="btn btn-sm btn-primary" id="fy-eval">Ma’am, Check Karo</button>
        </div>
        ${res ? `
          <div class="feedback-box ${res.verdict === 'good' ? 'correct' : res.verdict === 'partial' ? 'hint' : 'error'}">
            <div class="feedback-title">Score: ${res.scorePct}% (${res.nailed.length}/${fp.keywords.length} key concepts)</div>
            <p class="small"><strong>Nailed:</strong> ${res.nailed.length ? res.nailed.join(', ') : 'none yet'} &nbsp;|&nbsp; <strong>Missed:</strong> ${res.missed.length ? res.missed.join(', ') : 'zero!'}</p>
            <p class="small" style="margin-top:6px;"><strong>NCERT Model Answer:</strong> ${fp.modelAnswer}</p>
          </div>
        ` : ''}
        ${renderMamFloatingBar()}
        <div class="action-dock">
          <span></span>
          <button class="btn btn-sm btn-primary" id="fy-next">Next Feynman Topic</button>
        </div>
      </div>
    `;
    document.getElementById('fy-home').onclick = () => navigate('home');
    document.getElementById('fy-inp').oninput = (e) => { feynmanState.text = e.target.value; };
    document.getElementById('fy-mic').onclick = () => {
      startFeynmanSpeechInput(
        (txt) => { feynmanState.text = txt; draw(); toast('Captured speech!'); },
        (err) => toast(err)
      );
    };
    document.getElementById('fy-eval').onclick = () => {
      const txt = document.getElementById('fy-inp').value;
      feynmanState.text = txt;
      const ev = evaluateFeynmanAnswer(txt, fp);
      feynmanState.result = ev;
      const pack = st.mamMode === 'didi' ? MAM_SCRIPTS.didi : MAM_SCRIPTS.strict;
      const msg = ev.verdict === 'good' ? pack.feynmanGood : (ev.verdict === 'partial' ? pack.feynmanPartial : pack.feynmanWeak).replace('{missed}', ev.missed.join(', '));
      if (ev.verdict === 'good') { addXP(20); fireVictoryConfetti(); }
      draw();
      import('./engine/voiceMam.js').then((m) => m.speakAsMam(msg, ev.verdict === 'good' ? 'praise' : ev.verdict === 'partial' ? 'warn' : 'scold'));
    };
    document.getElementById('mam-mute')?.addEventListener('click', () => stopMamSpeech());
    document.getElementById('fy-next').onclick = () => {
      feynmanState = { idx: (feynmanState.idx + 1) % FEYNMAN_PROMPTS.length, text: '', result: null };
      draw();
    };
  };
  draw();
}

function renderBoardRubrics() {
  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <button class="btn btn-sm" id="rb-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:20px;">UP Board 5-Mark Examiner Rubrics</h1>
      <span></span>
    </div>
    <div class="rxn-list">
      ${BOARD_RUBRICS.map((r) => `
        <section class="card">
          <div class="rxn-head"><h3>${r.title}</h3><span class="pill pill-teal">${r.marks} Marks</span></div>
          <p class="small muted" style="margin-bottom:12px;">${r.question}</p>
          ${r.checklist.map((item) => `<label class="rubric-item" style="cursor:pointer;"><span><input type="checkbox" style="margin-right:8px;" />${item.label}</span><span class="pill pill-amber">${item.pts}</span></label>`).join('')}
        </section>
      `).join('')}
    </div>
  `;
  document.getElementById('rb-home').onclick = () => navigate('home');
}

function renderPrintCenter() {
  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <button class="btn btn-sm" id="pr-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:20px;">A4 Print Sheets &amp; Mock Generator</h1>
      <span></span>
    </div>
    <div class="split-grid">
      <section class="card">
        <h3>Spider-Web Chapter Cheat Sheets</h3>
        <p class="small muted" style="margin:6px 0 12px;">Ink-friendly black &amp; white A4 layout with central functional group diagram and reaction table.</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${CHAPTERS.map((c) => `<button class="btn btn-sm" style="justify-content:space-between;" data-prch="${c.id}"><span>${c.unit}: ${c.shortTitle}</span>${icon('printer', 'icon-xs')}</button>`).join('')}
        </div>
      </section>
      <section class="card">
        <h3>Custom Pen-Paper Mock Paper</h3>
        <p class="small muted" style="margin:6px 0 12px;">Prints the question paper first, followed by a detachable Answer Key + Hint Sheet on a new page.</p>
        <div class="field"><label>Chapter Filter</label>
          <select id="pm-ch"><option value="all">Full Syllabus (Units 13–20)</option>${CHAPTERS.map((c) => `<option value="${c.id}">${c.unit}: ${c.shortTitle}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Question Count</label>
          <select id="pm-cnt"><option value="10">10 Questions</option><option value="15" selected>15 Questions</option><option value="25">25 Questions</option><option value="45">45 Questions (Full Mock)</option></select>
        </div>
        <div class="field"><label>Difficulty</label>
          <select id="pm-diff"><option value="mixed">Mixed Standard</option><option value="hard">Hard (+ NOT/INCORRECT Traps)</option></select>
        </div>
        <button class="btn btn-primary btn-block" id="pm-go">${icon('printer', 'icon-sm')} Print Paper + Separate Key</button>
      </section>
    </div>
  `;
  document.getElementById('pr-home').onclick = () => navigate('home');
  root.querySelectorAll('[data-prch]').forEach((b) => b.onclick = () => printChapterCheatSheet(b.dataset.prch));
  document.getElementById('pm-go').onclick = () => printCustomMockPaper({
    chapterFilter: document.getElementById('pm-ch').value,
    count: Number(document.getElementById('pm-cnt').value),
    difficulty: document.getElementById('pm-diff').value
  });
}

function renderStatsBackup() {
  const st = loadState();
  const voices = getAvailableIndianVoices();
  const hasHi = hasHindiVoicePack();
  const chLabels = CHAPTERS.map((c) => c.unit.replace('Unit ', 'U'));
  const chVals = CHAPTERS.map((c) => getChapterMastery(getCardsByChapter(c.id)));

  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <button class="btn btn-sm" id="st-home">${icon('arrowLeft', 'icon-xs')} Home</button>
      <h1 style="font-size:21px;">Settings, Fonts &amp; Backup</h1>
      <span></span>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-val">${st.xp}</div><div class="kpi-lbl">Total XP</div></div>
      <div class="kpi-card"><div class="kpi-val">${st.streak}d</div><div class="kpi-lbl">Study Streak</div></div>
      <div class="kpi-card"><div class="kpi-val">${Object.keys(st.overrides).length}</div><div class="kpi-lbl">Custom Edits</div></div>
      <div class="kpi-card"><div class="kpi-val">${Object.keys(st.matrixDone).length}</div><div class="kpi-lbl">Matrix Solved</div></div>
    </div>

    <div class="split-grid" style="margin-bottom:16px;">
      <section class="card">
        <h3>Reading Font &amp; Theme</h3>
        <p class="small muted prose-block" style="margin:4px 0 14px;">Pick the font style that feels easiest on your eyes for long study sessions.</p>
        <div class="field">
          <label>Font Style</label>
          <select id="st-font-select">
            <option value="modern" ${(st.fontTheme || 'modern') === 'modern' ? 'selected' : ''}>Clean Modern (DM Sans + Outfit)</option>
            <option value="soft" ${st.fontTheme === 'soft' ? 'selected' : ''}>Soft Friendly (Nunito Sans)</option>
            <option value="classic" ${st.fontTheme === 'classic' ? 'selected' : ''}>Textbook Classic (Source Serif 4)</option>
            <option value="system" ${st.fontTheme === 'system' ? 'selected' : ''}>Crisp System (Device Native)</option>
          </select>
        </div>
        <div class="field">
          <label>Theme Palette</label>
          <select id="st-theme-select">
            <option value="light" ${st.theme === 'light' ? 'selected' : ''}>Lab Paper (Light)</option>
            <option value="sepia" ${st.theme === 'sepia' ? 'selected' : ''}>Warm Sepia Book</option>
            <option value="dark" ${st.theme === 'dark' ? 'selected' : ''}>Midnight Slate (Dark)</option>
          </select>
        </div>
        <button class="btn btn-sm" id="st-open-guide">Open ? Guide (Hinglish Manual)</button>
      </section>

      <section class="card">
        <h3>Ma’am Voice Controls</h3>
        <div class="field" style="margin-top:8px;">
          <label>Coach Mode</label>
          <select id="st-mam-mode">
            <option value="strict" ${st.mamMode === 'strict' ? 'selected' : ''}>Strict Ma’am / Daant</option>
            <option value="didi" ${st.mamMode === 'didi' ? 'selected' : ''}>Friendly Didi</option>
            <option value="silent" ${st.mamMode === 'silent' ? 'selected' : ''}>Silent Library Mode (Bubble Only)</option>
          </select>
        </div>
        <div class="field">
          <label>Pronunciation Mode</label>
          <select id="st-mam-lang">
            <option value="hi-IN" ${(st.mamLang || 'hi-IN') === 'hi-IN' ? 'selected' : ''}>hi-IN (Devanagari Hindi-Hinglish)</option>
            <option value="en-IN" ${st.mamLang === 'en-IN' ? 'selected' : ''}>en-IN (Indian English)</option>
          </select>
        </div>
        ${!hasHi ? `<div class="feedback-box hint" style="margin:6px 0 10px;padding:9px 12px;"><p class="tiny">No <code>hi-IN</code> voice pack detected on this browser — app will fall back cleanly to natural Indian English (<code>en-IN</code>).</p></div>` : ''}
        <div class="field">
          <label>Voice Picker</label>
          <select id="st-mam-voice">
            <option value="">Auto-Pick Best Indian Voice</option>
            ${voices.map((v) => `<option value="${v.name.replace(/"/g, '&quot;')}" ${st.mamVoice === v.name ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Speaking Speed</label>
          <select id="st-mam-rate">
            ${[0.85, 0.92, 1.0, 1.2].map((r) => `<option value="${r}" ${Math.abs((st.mamRate || 0.92) - r) < 0.03 ? 'selected' : ''}>${r}x</option>`).join('')}
          </select>
        </div>
        <button class="btn btn-sm btn-primary" id="st-mam-test">${icon('mic', 'icon-xs')} Test Ma’am Voice</button>
      </section>
    </div>

    <section class="card" style="margin-bottom:16px;">
      <h3>Chapter Mastery Analytics</h3>
      <div class="chart-box" id="mastery-chart-wrap" style="height:210px;margin-top:8px;"><canvas id="mastery-chart-canvas"></canvas></div>
    </section>

    <section class="card">
      <h3>Offline Backup &amp; Restore</h3>
      <p class="small muted prose-block" style="margin:6px 0 14px;">All progress, streaks, SM-2 review queues, custom edits, font &amp; voice settings stay 100% locally in your browser.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-export">${icon('download', 'icon-sm')} Export JSON Backup</button>
        <label class="btn" style="cursor:pointer;">${icon('upload', 'icon-sm')} Import JSON Backup<input type="file" id="inp-import" accept=".json,application/json" hidden /></label>
      </div>
    </section>
  `;

  renderBarChartJS('mastery-chart-canvas', { labels: chLabels, values: chVals, label: 'Mastery %' });

  document.getElementById('st-home').onclick = () => navigate('home');
  document.getElementById('st-open-guide').onclick = () => openGuideDrawer();
  document.getElementById('st-font-select').onchange = (e) => {
    const s = loadState();
    s.fontTheme = e.target.value;
    saveState(s);
    syncHeader();
    toast('Font style updated!');
  };
  document.getElementById('st-theme-select').onchange = (e) => {
    const s = loadState();
    s.theme = e.target.value;
    saveState(s);
    syncHeader();
    hydrateSmilesElements(root);
  };
  document.getElementById('st-mam-mode').onchange = (e) => { setMamMode(e.target.value); syncHeader(); toast(`Coach mode: ${e.target.value}`); };
  document.getElementById('st-mam-lang').onchange = (e) => { setMamLang(e.target.value); toast(`Pronunciation: ${e.target.value}`); };
  document.getElementById('st-mam-voice').onchange = (e) => { setMamVoice(e.target.value); toast('Voice saved.'); };
  document.getElementById('st-mam-rate').onchange = (e) => { setMamRate(e.target.value); toast(`Speed: ${e.target.value}x`); };
  document.getElementById('st-mam-test').onclick = () => {
    speakAsMamDual({
      displayText: 'Namaste beta! Copy-pen ready rakho — aqueous KOH aur alcoholic KOH ka trap kabhi mat bhoolna!',
      speakDevanagari: 'नमस्ते बेटा! copy pen ready रखो. aqueous K O H और alcoholic K O H का trap कभी मत भूलना.',
      speakEnIN: 'Hello beta! Keep your pen ready. Never confuse aqueous K O H with alcoholic K O H.'
    }, 'praise');
  };
  document.getElementById('btn-export').onclick = () => { exportBackupJSON(); toast('Backup JSON downloaded.'); };
  document.getElementById('inp-import').onchange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      await importBackupJSON(f);
      syncHeader();
      toast('Backup restored successfully!');
      renderStatsBackup();
    } catch (err) {
      toast(`Import failed: ${err.message}`);
    }
  };
}

/* ---------- GLOBAL CONTROLS & KEYBOARD SHORTCUTS ---------- */
document.getElementById('btn-home').onclick = () => navigate('home');
document.getElementById('btn-search').onclick = () => openDrawer('drawer-search');
document.getElementById('btn-guide')?.addEventListener('click', () => openGuideDrawer());
document.getElementById('btn-stats').onclick = () => navigate('stats');
document.getElementById('global-search-input').oninput = (e) => renderSearchResults(e.target.value);
document.getElementById('mam-mode-select').onchange = (e) => {
  setMamMode(e.target.value);
  toast(e.target.value === 'silent' ? 'Silent Library Mode (bubble only)' : e.target.value === 'didi' ? 'Friendly Didi Mode active' : 'Strict Desi Ma’am Mode active');
};
backdrop.onclick = closeDrawers;
document.querySelectorAll('[data-close-drawer]').forEach((b) => b.onclick = closeDrawers);

document.getElementById('mode-board').onclick = () => { const st = loadState(); st.examMode = 'board'; saveState(st); syncHeader(); renderCurrent(); toast('Switched to UP Board Mode'); };
document.getElementById('mode-neet').onclick = () => { const st = loadState(); st.examMode = 'neet'; saveState(st); syncHeader(); renderCurrent(); toast('Switched to NEET Mode (+4/−1)'); };
document.getElementById('btn-phase').onclick = () => {
  const st = loadState();
  st.phase = st.phase === 'neet-sprint' ? 'board-phase' : 'neet-sprint';
  saveState(st);
  syncHeader();
  renderCurrent();
  toast(st.phase === 'board-phase' ? 'Board Exam Phase active' : 'NEET Sprint Phase active');
};
document.getElementById('btn-theme').onclick = () => {
  const st = loadState();
  const order = ['light', 'dark', 'sepia'];
  const next = order[(order.indexOf(st.theme || 'light') + 1) % order.length];
  st.theme = next;
  saveState(st);
  syncHeader();
  hydrateSmilesElements(root);
  toast(next === 'sepia' ? 'Theme: Warm Sepia Book' : next === 'dark' ? 'Theme: Midnight Slate' : 'Theme: Lab Paper');
};

document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') {
    if (e.key === 'Escape') closeDrawers();
    return;
  }
  if (e.key === '/') { e.preventDefault(); openDrawer('drawer-search'); return; }
  if (e.key === '?') { e.preventDefault(); openGuideDrawer(); return; }
  if (e.key === 'Escape') { closeDrawers(); return; }
  const k = e.key.toLowerCase();
  if (k === 'b') {
    const st = loadState();
    st.examMode = st.examMode === 'board' ? 'neet' : 'board';
    saveState(st);
    syncHeader();
    renderCurrent();
    toast(st.examMode === 'board' ? 'UP Board Mode' : 'NEET Mode');
    return;
  }
  if (currentRoute === 'quiz' && activeQuiz) {
    if (['1', '2', '3', '4'].includes(k)) {
      const btn = root.querySelector(`[data-opt="${Number(k) - 1}"]`);
      if (btn && !btn.disabled) btn.click();
    } else if (k === 'h') document.getElementById('dock-hint')?.click();
    else if (k === 'r') document.getElementById('mam-reexplain')?.click();
    else if (k === 'f') document.getElementById('dock-fork')?.click();
    else if (k === 'e') document.getElementById('dock-energy')?.click();
    else if (k === 's') document.getElementById('dock-reveal')?.click();
    else if (k === 'n') document.getElementById('dock-next')?.click();
  }
});

/* Register Offline PWA Service Worker */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* silent on file:// */ });
  });
}

/* Boot */
syncHeader();
navigate('home');
maybeShowFirstVisitTour();
