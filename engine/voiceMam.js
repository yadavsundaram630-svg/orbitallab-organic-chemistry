/* =====================================================================
   engine/voiceMam.js
   "Strict Desi Ma'am" Hinglish Voice Coach
   - Uses browser-native Web Speech API (free, zero API keys!)
   - Prioritizes female Indian voices (hi-IN / en-IN: Google हिन्दी,
     Swara, Neerja, Lekha, Heera)
   - Modes: 'strict' (Daant) | 'didi' (Friendly Didi) | 'silent' (Text bubble only)
   - Pitch (~1.04) & Speed (0.85x / 0.95x / 1x / 1.2x)
   - Live SVG waveform + aria-live="polite" speech bubble
   - Optional SpeechRecognition for Feynman "Teacher Ban Jao" drill
   ===================================================================== */

import { MAM_SCRIPTS, buildReExplainAngles } from '../data/mam_scripts.js';
import { loadState, saveState } from './voiceAndState.js';

const PREFERRED_VOICE_PATTERNS = [
  /google.*हिन्दी/i, /swara/i, /neerja/i, /lekha/i, /heera/i, /kalpana/i,
  /priya/i, /veena/i, /raveena/i, /aditi/i, /kajal/i, /indian/i
];

let currentBubble = {
  mood: 'idle',
  text: 'Namaste beta! Focus mode ready. Galat jawab diya to Daant padegi, sahi diya to Shabaashi!',
  speaking: false,
  angleIdx: 0
};
let lastScriptIdx = -1;
let bubbleListeners = new Set();

export function onMamUpdate(fn) {
  bubbleListeners.add(fn);
  return () => bubbleListeners.delete(fn);
}

function emitUpdate() {
  for (const fn of bubbleListeners) {
    try { fn({ ...currentBubble }); } catch { /* ignore */ }
  }
}

export function getMamBubbleState() {
  return { ...currentBubble };
}

export function getAvailableIndianVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const indian = all.filter((v) => /hi[-_]IN|en[-_]IN/i.test(v.lang) || PREFERRED_VOICE_PATTERNS.some((re) => re.test(v.name)));
  return indian.length ? indian : all.slice(0, 12);
}

function pickBestVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const st = loadState();
  const all = window.speechSynthesis.getVoices() || [];
  if (!all.length) return null;
  if (st.mamVoice) {
    const exact = all.find((v) => v.name === st.mamVoice);
    if (exact) return exact;
  }
  for (const pat of PREFERRED_VOICE_PATTERNS) {
    const hit = all.find((v) => pat.test(v.name));
    if (hit) return hit;
  }
  return all.find((v) => /hi[-_]IN/i.test(v.lang)) || all.find((v) => /en[-_]IN/i.test(v.lang)) || all[0];
}

export function setMamMode(mode) {
  const st = loadState();
  st.mamMode = ['strict', 'didi', 'silent'].includes(mode) ? mode : 'strict';
  saveState(st);
  if (st.mamMode === 'silent') stopMamSpeech();
  emitUpdate();
}

export function setMamVoice(voiceName) {
  const st = loadState();
  st.mamVoice = voiceName;
  saveState(st);
}

export function setMamRate(rate) {
  const st = loadState();
  st.mamRate = Number(rate) || 0.96;
  saveState(st);
}

export function stopMamSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
  currentBubble.speaking = false;
  emitUpdate();
}

function pickScript(arr) {
  if (!arr || !arr.length) return '';
  let idx = Math.floor(Math.random() * arr.length);
  if (arr.length > 1 && idx === lastScriptIdx) idx = (idx + 1) % arr.length;
  lastScriptIdx = idx;
  return arr[idx];
}

function fillTemplate(tpl, ctx = {}) {
  const clean = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return tpl
    .replaceAll('{name}', clean(ctx.name) || 'is reaction')
    .replaceAll('{reagent}', clean(ctx.reagent) || 'reagent')
    .replaceAll('{substrate}', clean(ctx.substrate) || 'substrate')
    .replaceAll('{trap}', clean(ctx.trap) || 'NCERT exception')
    .replaceAll('{trick}', clean(ctx.trick) || '')
    .replaceAll('{missed}', clean(ctx.missed) || 'key NCERT concept');
}

export function speakAsMam(text, mood = 'info', { slow = false } = {}) {
  const st = loadState();
  const mode = st.mamMode || 'strict';
  const cleanText = String(text || '').replace(/<[^>]+>/g, ' ').replace(/→/g, ' gives ').replace(/Δ/g, ' heat ').replace(/\s+/g, ' ').trim();
  currentBubble = { ...currentBubble, mood, text: cleanText, speaking: false };

  if (mode === 'silent' || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    emitUpdate();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanText);
    const voice = pickBestVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || 'hi-IN';
    } else {
      utter.lang = 'hi-IN';
    }
    const baseRate = Number(st.mamRate) || 0.96;
    utter.rate = slow ? Math.max(0.8, baseRate - 0.1) : baseRate;
    utter.pitch = mode === 'strict' ? 1.05 : 1.03;

    utter.onstart = () => { currentBubble.speaking = true; emitUpdate(); };
    utter.onend = () => { currentBubble.speaking = false; emitUpdate(); };
    utter.onerror = () => { currentBubble.speaking = false; emitUpdate(); };
    currentBubble.speaking = true;
    emitUpdate();
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    emitUpdate();
    return false;
  }
}

export function mamReactStrike(strikeCount, q) {
  const st = loadState();
  const pack = st.mamMode === 'didi' ? MAM_SCRIPTS.didi : MAM_SCRIPTS.strict;
  const ctx = {
    name: q?.sourceCard?.name || q?.format,
    reagent: q?.sourceCard?.reagent || q?.svgParams?.reagent || 'reagent',
    substrate: q?.sourceCard?.substrate || q?.svgParams?.substrate || 'substrate',
    trap: q?.trap || q?.sourceCard?.trap || 'reagent selectivity'
  };

  if (strikeCount <= 1) {
    const line = fillTemplate(pickScript(pack.strike1), ctx);
    const full = `${line} Hint 1: ${q?.hint1 || ''}`;
    speakAsMam(full, 'warn');
    return full;
  }
  if (strikeCount === 2) {
    const line = fillTemplate(pickScript(pack.strike2), ctx);
    const full = `${line} Hint 2: ${q?.hint2 || ''}`;
    speakAsMam(full, 'scold');
    return full;
  }
  const line = fillTemplate(pickScript(pack.strike3), ctx);
  const full = `${line} ${q?.mechanism || ''}`;
  speakAsMam(full, 'roast', { slow: true });
  return full;
}

export function mamPraise(q) {
  const st = loadState();
  const pack = st.mamMode === 'didi' ? MAM_SCRIPTS.didi : MAM_SCRIPTS.strict;
  const ctx = { reagent: q?.sourceCard?.reagent || 'reagent' };
  const line = fillTemplate(pickScript(pack.praise), ctx);
  speakAsMam(line, 'praise');
  return line;
}

export function mamReExplainCycle(card) {
  const angles = buildReExplainAngles(card);
  const chosen = angles[currentBubble.angleIdx % angles.length];
  currentBubble.angleIdx = (currentBubble.angleIdx + 1) % angles.length;
  const msg = `[${chosen.angle}] ${chosen.text}`;
  speakAsMam(msg, 'explain');
  return chosen;
}

export function renderMamVoiceBarSVG(speaking = false) {
  const cls = speaking ? 'mam-wave active' : 'mam-wave';
  return `<svg class="${cls}" viewBox="0 0 28 20" width="28" height="20" aria-hidden="true">
    <rect x="2" y="6" width="3.5" height="8" rx="1.75" fill="currentColor" class="w1"/>
    <rect x="8.5" y="3" width="3.5" height="14" rx="1.75" fill="currentColor" class="w2"/>
    <rect x="15" y="5" width="3.5" height="10" rx="1.75" fill="currentColor" class="w3"/>
    <rect x="21.5" y="7" width="3.5" height="6" rx="1.75" fill="currentColor" class="w4"/>
  </svg>`;
}

export function startFeynmanSpeechInput(onResult, onError) {
  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!SR) {
    onError?.('Speech recognition not available in this browser — please type your explanation.');
    return null;
  }
  const rec = new SR();
  rec.lang = 'en-IN';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    const transcript = e.results?.[0]?.[0]?.transcript || '';
    onResult?.(transcript);
  };
  rec.onerror = (e) => onError?.(e.error || 'Microphone error');
  rec.start();
  return rec;
}

export function renderMamFloatingBar() {
  const st = loadState();
  const modeLabel = st.mamMode === 'didi' ? 'Friendly Didi' : st.mamMode === 'silent' ? 'Silent Mode' : 'Strict Ma’am';
  const moodCls = currentBubble.mood === 'praise' ? 'praise' : currentBubble.mood === 'scold' || currentBubble.mood === 'roast' ? 'scold' : currentBubble.mood === 'warn' ? 'warn' : '';
  return `
    <div class="mam-bar ${moodCls}" id="mam-voice-bar" role="region" aria-label="Ma'am Hinglish Voice Coach">
      <div class="mam-bar-left">
        <span class="mam-avatar">${renderMamVoiceBarSVG(currentBubble.speaking)}</span>
        <div class="mam-bubble" id="mam-live-bubble" aria-live="polite">
          <strong class="mam-name">${modeLabel}:</strong>
          <span id="mam-live-text">${currentBubble.text}</span>
        </div>
      </div>
      <div class="mam-bar-actions">
        <button class="dock-btn btn-sm" id="mam-reexplain" title="Cycle 3 teaching angles (R)">Phir Se Samjhao <kbd>R</kbd></button>
        <button class="dock-btn btn-sm" id="mam-mute" title="Stop speaking">Stop</button>
      </div>
    </div>
  `;
}
