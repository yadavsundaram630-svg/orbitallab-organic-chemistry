/* =====================================================================
   engine/cheatSheetPrint.js
   1. Auto "Spider-Web" One-Page A4 Cheat Sheet per chapter (@media print)
   2. Custom Pen-Paper Mock Paper + Separate Answer & Hint Key (@media print)
   ===================================================================== */

import { CHAPTERS } from '../data/syllabus_map.js';
import { getCardsByChapter, getAllCards, buildQuestionFromCard, buildNotIncorrectQuestion } from './questionGenerator.js';
import { escapeXml } from './animations.js';

function buildSpiderSVG(centerLabel, cards) {
  const items = cards.slice(0, 8);
  const cx = 340;
  const cy = 175;
  const rx = 240;
  const ry = 126;

  const spokes = items.map((c, i) => {
    const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
    const x = cx + rx * Math.cos(a);
    const y = cy + ry * Math.sin(a);
    const title = String(c.name).replace(/<[^>]+>/g, '').slice(0, 22);
    const reag = String(c.reagent).replace(/<[^>]+>/g, '').slice(0, 24);
    return `
      <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#222" stroke-width="1.2"/>
      <rect x="${(x - 84).toFixed(1)}" y="${(y - 22).toFixed(1)}" width="168" height="44" rx="6" fill="#FFFFFF" stroke="#000" stroke-width="1.2"/>
      <text x="${x.toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#000">${escapeXml(title)}</text>
      <text x="${x.toFixed(1)}" y="${(y + 11).toFixed(1)}" text-anchor="middle" font-size="8" fill="#333">${escapeXml(reag)}</text>
    `;
  }).join('');

  return `<svg class="spider-svg" viewBox="0 0 680 350" width="680" height="350">
    ${spokes}
    <rect x="${cx - 72}" y="${cy - 30}" width="144" height="60" rx="10" fill="#F0F0F0" stroke="#000" stroke-width="2"/>
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000">${escapeXml(centerLabel)}</text>
  </svg>`;
}

export function printChapterCheatSheet(chapterId) {
  const ch = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
  const cards = getCardsByChapter(ch.id);
  const printRoot = document.getElementById('print-root');
  if (!printRoot) return;

  const rows = cards.map((c) => `
    <tr>
      <td><strong>${c.name}</strong><br><small>[${c.syncTag}]</small></td>
      <td>${c.substrate}</td>
      <td>${c.reagent}<br><small>${c.condition || ''}</small></td>
      <td>${c.product}</td>
      <td>${c.trap ? `<strong>TRAP:</strong> ${c.trap}` : c.trick}</td>
    </tr>
  `).join('');

  printRoot.innerHTML = `
    <div class="print-sheet">
      <h1>${ch.unit}: ${ch.title} — One-Page A4 Spider-Web Cheat Sheet</h1>
      <p><strong>Scope:</strong> ${ch.weightage} · ${ch.upBoardMarks} · <strong>Sources:</strong> ${ch.sourceRef}</p>
      <div style="text-align:center;margin:10px 0;">${buildSpiderSVG(ch.spiderCenter || ch.shortTitle, cards)}</div>
      <h2>Master Reaction, Reagent &amp; Exception Table</h2>
      <table>
        <thead>
          <tr><th>Reaction / Concept</th><th>Substrate</th><th>Reagent &amp; Condition</th><th>Product / Outcome</th><th>Trick / Trap</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="font-size:8.5pt;color:#444;">Generated offline by OrbitalLab Organic Chemistry · Ink-friendly Black &amp; White A4 Print Sheet</p>
    </div>
  `;

  window.print();
}

export function printCustomMockPaper({ chapterFilter = 'all', count = 15, difficulty = 'mixed' } = {}) {
  const printRoot = document.getElementById('print-root');
  if (!printRoot) return;

  let pool = chapterFilter === 'all' ? getAllCards() : getCardsByChapter(chapterFilter);
  if (!pool.length) pool = getAllCards();
  const picked = [];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  for (let i = 0; i < count; i++) {
    if (difficulty === 'hard' && i % 4 === 3) {
      picked.push(buildNotIncorrectQuestion());
    } else {
      const c = shuffled[i % shuffled.length];
      picked.push(buildQuestionFromCard(c, i % 3 === 0 ? 'product' : i % 3 === 1 ? 'reagent' : 'ar'));
    }
  }

  const qHtml = picked.map((q, idx) => `
    <div class="print-q">
      <div><strong>Q${idx + 1}.</strong> <small>[${q.format}]</small> ${q.stem}</div>
      <div style="margin-top:4px;padding-left:14px;">
        ${q.options.map((opt, oi) => `<div>(${String.fromCharCode(65 + oi)}) ${opt}</div>`).join('')}
      </div>
    </div>
  `).join('');

  const keyHtml = picked.map((q, idx) => `
    <tr>
      <td><strong>Q${idx + 1}</strong></td>
      <td><strong>(${String.fromCharCode(65 + q.answer)})</strong></td>
      <td>${q.hint1 || ''} · ${q.trick || ''}</td>
    </tr>
  `).join('');

  printRoot.innerHTML = `
    <div class="print-sheet">
      <h1>OrbitalLab Custom Organic Chemistry Test Paper</h1>
      <p><strong>Questions:</strong> ${count} &nbsp;|&nbsp; <strong>Marking:</strong> +4 / −1 (NEET) &nbsp;|&nbsp; <strong>Filter:</strong> ${chapterFilter.toUpperCase()} · ${difficulty.toUpperCase()}</p>
      ${qHtml}
      <div class="page-break"></div>
      <h1>Answer Key &amp; Concise Hint Sheet (Detach Before Test)</h1>
      <table>
        <thead><tr><th>Q#</th><th>Key</th><th>Hint / Trick</th></tr></thead>
        <tbody>${keyHtml}</tbody>
      </table>
    </div>
  `;

  window.print();
}
