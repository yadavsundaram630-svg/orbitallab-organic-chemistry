/* =====================================================================
   engine/voiceAndState.js
   - localStorage persistence (progress, XP, streak, SM-2, overrides,
     attempted hashes, matrix conquered cells, blind-spot logs)
   - Free Web Speech API hands-free audio recall
   - JSON Backup Export / Import Restore
   - Chemical subscript/superscript helper (safe HTML rendering)
   ===================================================================== */

const STORAGE_KEY = 'orbitallab_oc_state_v1';

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function defaultState() {
  return {
    theme: 'light',
    fontTheme: 'modern',    // 'modern' | 'soft' | 'classic' | 'system'
    examMode: 'neet',       // 'board' | 'neet'
    phase: 'neet-sprint',   // 'board-phase' | 'neet-sprint'
    mamMode: 'strict',      // 'strict' | 'didi' | 'silent'
    mamLang: 'hi-IN',       // 'hi-IN' | 'en-IN'
    mamVoice: '',
    mamRate: 0.92,
    tourSeen: false,
    xp: 0,
    streak: 1,
    lastStudyDate: todayISO(),
    dailyWarmupDoneDate: '',
    mastery: {},            // { cardId: 0..100 }
    sm2: {},                // { cardId: { reps, interval, ease, due, lapses } }
    overrides: {},          // { cardId: { name, reagent, product, trap, customNote, updatedAt } }
    attemptedHashes: [],    // anti-repeat ring buffer (max 400)
    matrixDone: {},         // { "alkene->acid": true }
    wrongLog: [],           // [{ cardId, chapterId, reason, ts }]
    bossBadges: [],         // earned badge IDs
    mockHistory: []         // [{ date, score, max, breakdown }]
  };
}

let stateCache = null;

export function loadState() {
  if (stateCache) return stateCache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      stateCache = { ...defaultState(), ...JSON.parse(raw) };
    } else {
      stateCache = defaultState();
    }
  } catch {
    stateCache = defaultState();
  }
  updateStreakOnVisit(stateCache);
  return stateCache;
}

export function saveState(next = stateCache) {
  if (!next) return;
  stateCache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateCache));
  } catch {
    /* ignore quota errors in private mode */
  }
}

function updateStreakOnVisit(st) {
  const today = todayISO();
  if (!st.lastStudyDate) {
    st.lastStudyDate = today;
    st.streak = 1;
    return;
  }
  if (st.lastStudyDate === today) return;
  const diffDays = Math.round((new Date(today) - new Date(st.lastStudyDate)) / 86400000);
  st.streak = diffDays === 1 ? (st.streak || 0) + 1 : 1;
  st.lastStudyDate = today;
}

export function addXP(points) {
  const st = loadState();
  st.xp = Math.max(0, (st.xp || 0) + points);
  saveState(st);
  const el = document.getElementById('xp-count');
  if (el) el.textContent = st.xp;
  const stEl = document.getElementById('streak-count');
  if (stEl) stEl.textContent = `${st.streak || 1}d`;
}

export function recordMastery(cardId, delta) {
  const st = loadState();
  const prev = st.mastery[cardId] || 0;
  st.mastery[cardId] = Math.max(0, Math.min(100, prev + delta));
  saveState(st);
}

export function getChapterMastery(chapterCards) {
  if (!chapterCards.length) return 0;
  const st = loadState();
  const sum = chapterCards.reduce((acc, c) => acc + (st.mastery[c.id] || 0), 0);
  return Math.round(sum / chapterCards.length);
}

export function markAttempted(hash) {
  const st = loadState();
  if (!st.attemptedHashes.includes(hash)) {
    st.attemptedHashes.push(hash);
    if (st.attemptedHashes.length > 400) st.attemptedHashes.shift();
    saveState(st);
  }
}

export function hasAttempted(hash) {
  return loadState().attemptedHashes.includes(hash);
}

export function getEffectiveCard(card) {
  const ov = loadState().overrides[card.id];
  if (!ov) return card;
  return {
    ...card,
    name: ov.name || card.name,
    reagent: ov.reagent || card.reagent,
    product: ov.product || card.product,
    trap: ov.trap !== undefined && ov.trap !== '' ? ov.trap : card.trap,
    trick: ov.trick || card.trick,
    customNote: ov.customNote || '',
    isOverridden: true
  };
}

export function saveCardOverride(cardId, patch) {
  const st = loadState();
  st.overrides[cardId] = { ...patch, updatedAt: new Date().toISOString() };
  saveState(st);
}

export function resetCardOverride(cardId) {
  const st = loadState();
  delete st.overrides[cardId];
  saveState(st);
}

export function exportBackupJSON() {
  const data = JSON.stringify(loadState(), null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `orbitallab-backup-${todayISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function importBackupJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed !== 'object' || parsed === null) throw new Error('Invalid JSON structure');
        const merged = { ...defaultState(), ...parsed };
        saveState(merged);
        resolve(merged);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Could not read backup file'));
    reader.readAsText(file);
  });
}

/* Format plain formula digits into crisp HTML subscripts/superscripts
   when rendering dynamic text. Leaves existing <sub>/<sup> untouched. */
export function formatChem(text = '') {
  if (!text) return '';
  if (/<(sub|sup|strong|em|br|span)\b/i.test(text)) return text;
  let out = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  out = out
    .replace(/([A-Za-z\)\]])([0-9]+)/g, '$1<sub>$2</sub>')
    .replace(/(\b[0-9]+)([+\-])\b/g, '<sup>$1$2</sup>')
    .replace(/([A-Za-z\])])(\^?\+)(?![A-Za-z])/g, '$1<sup>+</sup>')
    .replace(/([A-Za-z\])])(−|-)(?=[\s,.;:)\]]|$)/g, (m, a, b) => (b === '−' ? `${a}<sup>−</sup>` : m));
  return out;
}

/* Free Web Speech API Audio Recall */
export function speakText(text, rate = 0.96) {
  if (!('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const clean = String(text)
      .replace(/<[^>]+>/g, ' ')
      .replace(/₁/g, ' 1').replace(/₂/g, ' 2').replace(/₃/g, ' 3').replace(/₄/g, ' 4')
      .replace(/→/g, ' gives ')
      .replace(/⇌/g, ' in equilibrium with ')
      .replace(/≡/g, ' triple bond ')
      .replace(/Δ/g, ' heat ')
      .replace(/\s+/g, ' ')
      .trim();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-IN';
    utter.rate = rate;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}
