/* =====================================================================
   engine/voiceMam.js
   Dual-Script "Strict Desi Ma'am" Hinglish Voice Coach
   - Uses displayText (natural Roman Hinglish) in live speech bubble
   - Speaks speakDevanagari (with hi-IN voice) or speakEnIN (en-IN fallback)
   - Chemical Speech Sanitizer converts formulas/symbols cleanly with pauses
   - Mode toggle: 'strict' | 'didi' | 'silent'
   - Lang toggle: 'hi-IN' (Hindi-Hinglish) | 'en-IN' (Indian English)
   - Zero paid APIs, 100% browser-native Web Speech API
   ===================================================================== */

import { MAM_SCRIPTS, buildReExplainAngles } from '../data/mam_scripts.js';
import { loadState, saveState } from './voiceAndState.js';

const PREFERRED_HI_PATTERNS = [/google.*हिन्दी/i, /swara/i, /lekha/i, /kalpana/i, /hi[-_]in/i];
const PREFERRED_EN_IN_PATTERNS = [/neerja/i, /heera/i, /veena/i, /raveena/i, /aditi/i, /google.*english.*india/i, /en[-_]in/i];

let currentBubble = {
  mood: 'idle',
  text: 'Namaste beta! Focus mode ready. Galat jawab diya to Daant padegi, sahi diya to Shabaashi!',
  speaking: false,
  angleIdx: 0
};
let lastScriptIdx = -1;
const bubbleListeners = new Set();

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

/* Chemical Speech Sanitizer — makes formulas & symbols sound natural */
export function sanitizeForSpeech(rawText, lang = 'hi-IN') {
  const isHi = /^hi/i.test(lang);
  let t = String(rawText || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, ' and ')
    .replace(/&lt;/g, ' less than ')
    .replace(/&gt;/g, ' greater than ')
    .replace(/&nbsp;/g, ' ');

  const replacements = [
    [/623\s*K\s*,\s*300\s*atm/gi, isHi ? '623 Kelvin और 300 atmosphere' : '623 Kelvin and 300 atmosphere'],
    [/H₂SO₄|H2SO4/g, 'H 2 S O 4'],
    [/CrO₂Cl₂|CrO2Cl2/g, 'chromyl chloride'],
    [/SOCl₂|SOCl2/g, 'S O C l 2'],
    [/NaBH₄|NaBH4/g, 'sodium borohydride'],
    [/LiAlH₄|LiAlH4/g, 'lithium aluminium hydride'],
    [/KMnO₄|KMnO4/g, 'K M n O 4'],
    [/K₂Cr₂O₇|K2Cr2O7/g, 'potassium dichromate'],
    [/HNO₃|HNO3/g, 'H N O 3'],
    [/CHCl₃|CHCl3/g, 'chloroform'],
    [/CHI₃|CHI3/g, 'iodoform'],
    [/NaHCO₃|NaHCO3/g, 'sodium bicarbonate'],
    [/NaHSO₃|NaHSO3/g, 'sodium bisulfite'],
    [/H₃PO₂|H3PO2/g, 'hypophosphorous acid'],
    [/HBF₄|HBF4/g, 'H B F 4'],
    [/B₂H₆|B2H6/g, 'diborane'],
    [/H₂O₂|H2O2/g, 'hydrogen peroxide'],
    [/H₂O|H2O/g, 'water'],
    [/H₃O⁺|H3O\+/g, 'H 3 O plus'],
    [/CO₂|CO2/g, 'C O 2'],
    [/SO₂|SO2/g, 'S O 2'],
    [/SN1|S<sub>N<\/sub>1/gi, 'S N 1'],
    [/SN2|S<sub>N<\/sub>2/gi, 'S N 2'],
    [/SNi|S<sub>N<\/sub>i/gi, 'S N i'],
    [/N₂⁺|N2\+/g, 'N 2 plus'],
    [/N₂|N2/g, 'N 2'],
    [/H₂|H2/g, 'H 2'],
    [/O₃|O3/g, 'ozone'],
    [/Br₂|Br2/g, 'bromine'],
    [/Cl₂|Cl2/g, 'chlorine'],
    [/I₂|I2/g, 'iodine'],
    [/NH₃|NH3/g, 'ammonia'],
    [/NH₂OH|NH2OH/g, 'hydroxylamine'],
    [/Cu₂O|Cu2O/g, 'copper 1 oxide'],
    [/AgNO₃|AgNO3/g, 'silver nitrate'],
    [/FeCl₃|FeCl3/g, 'ferric chloride'],
    [/AlCl₃|AlCl3/g, 'aluminium chloride'],
    [/\[Fe\(SCN\)\]²⁺/g, 'iron thiocyanate complex'],
    [/:CCl₂|:CCl2/g, 'dichlorocarbene'],
    [/δ\+|δ⁺/g, 'partial positive'],
    [/δ−|δ⁻|δ-/g, 'partial negative'],
    [/α-H/g, 'alpha hydrogen'],
    [/β-H/g, 'beta hydrogen'],
    [/1°/g, 'primary'],
    [/2°/g, 'secondary'],
    [/3°/g, 'tertiary'],
    [/pKₐ|pK_a|pKa/g, 'p K a'],
    [/pK_b|pKb/g, 'p K b'],
    [/→/g, isHi ? ' से बनता है, ' : ' gives, '],
    [/⇌/g, ' in equilibrium with '],
    [/↑/g, isHi ? ' gas निकलती है, ' : ' gas evolves, '],
    [/↓/g, isHi ? ' precipitate बनता है, ' : ' precipitate forms, '],
    [/Δ/g, isHi ? ' heat के साथ ' : ' with heat '],
    [/≡/g, ' triple bond '],
    [/–|—/g, ' '],
    [/\(|\)/g, ', '],
    [/\|/g, '. '],
    [/·/g, ', '],
    [/\s+/g, ' ']
  ];

  for (const [pat, rep] of replacements) {
    t = t.replace(pat, rep);
  }
  return t.replace(/,\s*,+/g, ', ').replace(/\.\s*\.+/g, '. ').trim();
}

export function getAvailableIndianVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const indian = all.filter((v) => /hi[-_]IN|en[-_]IN/i.test(v.lang) || [...PREFERRED_HI_PATTERNS, ...PREFERRED_EN_IN_PATTERNS].some((re) => re.test(v.name)));
  return indian.length ? indian : all.slice(0, 12);
}

export function hasHindiVoicePack() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const all = window.speechSynthesis.getVoices() || [];
  return all.some((v) => /hi[-_]IN/i.test(v.lang) || /google.*हिन्दी|swara|lekha|kalpana/i.test(v.name));
}

function pickBestVoice(targetLang = 'hi-IN') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const st = loadState();
  const all = window.speechSynthesis.getVoices() || [];
  if (!all.length) return null;
  if (st.mamVoice) {
    const exact = all.find((v) => v.name === st.mamVoice);
    if (exact) return exact;
  }
  const patterns = /^hi/i.test(targetLang)
    ? [...PREFERRED_HI_PATTERNS, ...PREFERRED_EN_IN_PATTERNS]
    : [...PREFERRED_EN_IN_PATTERNS, ...PREFERRED_HI_PATTERNS];
  for (const pat of patterns) {
    const hit = all.find((v) => pat.test(v.name) || pat.test(v.lang));
    if (hit) return hit;
  }
  return all[0];
}

export function setMamMode(mode) {
  const st = loadState();
  st.mamMode = ['strict', 'didi', 'silent'].includes(mode) ? mode : 'strict';
  saveState(st);
  if (st.mamMode === 'silent') stopMamSpeech();
  emitUpdate();
}

export function setMamLang(lang) {
  const st = loadState();
  st.mamLang = lang === 'en-IN' ? 'en-IN' : 'hi-IN';
  saveState(st);
}

export function setMamVoice(voiceName) {
  const st = loadState();
  st.mamVoice = voiceName;
  saveState(st);
}

export function setMamRate(rate) {
  const st = loadState();
  st.mamRate = Number(rate) || 0.92;
  saveState(st);
}

export function stopMamSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
  currentBubble.speaking = false;
  emitUpdate();
}

function pickScriptObj(arr) {
  if (!arr || !arr.length) return { displayText: '', speakDevanagari: '', speakEnIN: '' };
  let idx = Math.floor(Math.random() * arr.length);
  if (arr.length > 1 && idx === lastScriptIdx) idx = (idx + 1) % arr.length;
  lastScriptIdx = idx;
  return arr[idx];
}

function fillTemplate(tpl, ctx = {}) {
  const clean = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return String(tpl || '')
    .replaceAll('{name}', clean(ctx.name) || 'is reaction')
    .replaceAll('{reagent}', clean(ctx.reagent) || 'reagent')
    .replaceAll('{substrate}', clean(ctx.substrate) || 'substrate')
    .replaceAll('{trap}', clean(ctx.trap) || 'NCERT exception')
    .replaceAll('{trick}', clean(ctx.trick) || '')
    .replaceAll('{missed}', clean(ctx.missed) || 'key concept');
}

/* Dual-script speaker: shows natural Roman Hinglish, speaks Devanagari (hi-IN) or Indian English (en-IN) */
export function speakAsMamDual({ displayText, speakDevanagari, speakEnIN }, mood = 'info', { slow = false } = {}) {
  const st = loadState();
  const mode = st.mamMode || 'strict';
  const cleanDisplay = String(displayText || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  currentBubble = { ...currentBubble, mood, text: cleanDisplay, speaking: false };

  if (mode === 'silent' || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    emitUpdate();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const prefLang = st.mamLang || 'hi-IN';
    const voice = pickBestVoice(prefLang);
    const useHindi = prefLang === 'hi-IN' && voice && /hi[-_]in/i.test(voice.lang);
    const rawSpoken = useHindi ? (speakDevanagari || cleanDisplay) : (speakEnIN || cleanDisplay);
    const spoken = sanitizeForSpeech(rawSpoken, useHindi ? 'hi-IN' : 'en-IN');

    const utter = new SpeechSynthesisUtterance(spoken);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || (useHindi ? 'hi-IN' : 'en-IN');
    } else {
      utter.lang = prefLang;
    }
    const baseRate = Number(st.mamRate) || 0.92;
    utter.rate = slow ? Math.max(0.78, baseRate - 0.1) : baseRate;
    utter.pitch = 1.01;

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

export function speakAsMam(text, mood = 'info', opts = {}) {
  return speakAsMamDual({ displayText: text, speakDevanagari: text, speakEnIN: text }, mood, opts);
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
    const obj = pickScriptObj(pack.strike1);
    const h = q?.hint1 || '';
    const displayText = `${fillTemplate(obj.displayText, ctx)} Hint 1: ${h}`;
    speakAsMamDual({
      displayText,
      speakDevanagari: `${fillTemplate(obj.speakDevanagari, ctx)} hint 1 है, ${h}`,
      speakEnIN: `${fillTemplate(obj.speakEnIN, ctx)} Hint 1: ${h}`
    }, 'warn');
    return displayText;
  }
  if (strikeCount === 2) {
    const obj = pickScriptObj(pack.strike2);
    const h = q?.hint2 || '';
    const displayText = `${fillTemplate(obj.displayText, ctx)} Hint 2: ${h}`;
    speakAsMamDual({
      displayText,
      speakDevanagari: `${fillTemplate(obj.speakDevanagari, ctx)} hint 2 है, ${h}`,
      speakEnIN: `${fillTemplate(obj.speakEnIN, ctx)} Hint 2: ${h}`
    }, 'scold');
    return displayText;
  }
  const obj = pickScriptObj(pack.strike3);
  const mech = q?.mechanism || '';
  const displayText = `${fillTemplate(obj.displayText, ctx)} ${mech}`;
  speakAsMamDual({
    displayText,
    speakDevanagari: `${fillTemplate(obj.speakDevanagari, ctx)} ${mech}`,
    speakEnIN: `${fillTemplate(obj.speakEnIN, ctx)} ${mech}`
  }, 'roast', { slow: true });
  return displayText;
}

export function mamPraise(q) {
  const st = loadState();
  const pack = st.mamMode === 'didi' ? MAM_SCRIPTS.didi : MAM_SCRIPTS.strict;
  const ctx = { reagent: q?.sourceCard?.reagent || 'reagent' };
  const obj = pickScriptObj(pack.praise);
  const displayText = fillTemplate(obj.displayText, ctx);
  speakAsMamDual({
    displayText,
    speakDevanagari: fillTemplate(obj.speakDevanagari, ctx),
    speakEnIN: fillTemplate(obj.speakEnIN, ctx)
  }, 'praise');
  return displayText;
}

export function mamReExplainCycle(card) {
  const angles = buildReExplainAngles(card);
  const chosen = angles[currentBubble.angleIdx % angles.length];
  currentBubble.angleIdx = (currentBubble.angleIdx + 1) % angles.length;
  const displayText = `[${chosen.angle}] ${chosen.text}`;
  speakAsMamDual({
    displayText,
    speakDevanagari: chosen.speakDevanagari || chosen.text,
    speakEnIN: chosen.speakEnIN || chosen.text
  }, 'explain');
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
  rec.onresult = (e) => { onResult?.(e.results?.[0]?.[0]?.transcript || ''); };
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
