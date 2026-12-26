/* =====================================================================
   engine/chemRenderer.js
   CDN + Graceful Offline Fallback Wrapper:
   1. SmilesDrawer v2.4.2 (2D molecules with E/Z stereo, theme-synced)
   2. KaTeX v0.19.1 + mhchem (\ce{...}, \pu{...}, equations & numericals)
   3. 3Dmol.js v3.0.0 (LAZY-LOADED strictly when opening 3D Stereo Flip Lab!)
   4. Chart.js v4.6.4 (Blind-Spot Matrix, Mastery & Physical Trends)
   5. canvas-confetti v1.9.4 (subtle teal/amber/gold victory bursts)
   6. Anime.js v5.1.0 (smooth staggered reveals respecting reduced-motion)
   ===================================================================== */

let threeDMolPromise = null;
let animePromise = null;
let chartInstances = new Map();

/* ---------- 1. KaTeX + mhchem ---------- */
export function renderKatexMath(tex, displayMode = false, fallbackHtml = '') {
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    try {
      return window.katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      return fallbackHtml || tex;
    }
  }
  return fallbackHtml || tex.replace(/\\ce\{([^}]+)\}/g, '$1').replace(/\\pu\{([^}]+)\}/g, '$1');
}

export function renderCE(ceExpr, displayMode = false) {
  return renderKatexMath(`\\ce{${ceExpr}}`, displayMode, ceExpr);
}

/* ---------- 2. SmilesDrawer v2.4.2 ---------- */
export function drawSmilesOnCanvas(canvasEl, smiles, options = {}) {
  if (!canvasEl || !smiles) return false;
  const SD = typeof window !== 'undefined' ? window.SmilesDrawer : null;
  if (!SD) return false;

  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  const themeName = theme === 'dark' ? 'dark' : 'light';
  const width = options.width || canvasEl.width || 240;
  const height = options.height || canvasEl.height || 140;

  try {
    const parseOpts = {
      width,
      height,
      bondThickness: 1.5,
      bondLength: 18,
      shortBondLength: 0.85,
      fontSizeLarge: 9,
      fontSizeSmall: 6,
      padding: 12,
      terminalCarbons: false,
      explicitHydrogens: false,
      themes: {
        light: {
          C: theme === 'sepia' ? '#2C2418' : '#18181B',
          O: '#BE123C',
          N: '#0F766E',
          F: '#15803D',
          Cl: '#15803D',
          Br: '#B45309',
          I: '#6D28D9',
          S: '#B45309',
          P: '#D97706',
          BACKGROUND: 'transparent'
        },
        dark: {
          C: '#F1F5F9',
          O: '#FB7185',
          N: '#2DD4BF',
          F: '#4ADE80',
          Cl: '#4ADE80',
          Br: '#FBBF24',
          I: '#C4B5FD',
          S: '#FBBF24',
          P: '#F59E0B',
          BACKGROUND: 'transparent'
        }
      }
    };

    if (typeof SD.SmiDrawer === 'function') {
      const drawer = new SD.SmiDrawer(parseOpts);
      drawer.draw(smiles, canvasEl, themeName);
      return true;
    }
    if (typeof SD.Drawer === 'function' && typeof SD.parse === 'function') {
      const drawer = new SD.Drawer(parseOpts);
      SD.parse(smiles, (tree) => {
        drawer.draw(tree, canvasEl, themeName, false);
      }, () => {});
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function hydrateSmilesElements(scope = document) {
  const nodes = scope.querySelectorAll('canvas[data-smiles], svg[data-smiles]');
  nodes.forEach((el) => {
    const smi = el.dataset.smiles;
    if (!smi) return;
    const ok = drawSmilesOnCanvas(el, smi, {
      width: Number(el.getAttribute('width')) || 220,
      height: Number(el.getAttribute('height')) || 120
    });
    if (ok) {
      el.classList.add('smiles-ready');
      const fb = el.nextElementSibling;
      if (fb && fb.classList.contains('smiles-fallback')) fb.style.display = 'none';
    }
  });
}

/* ---------- 3. Lazy-Loaded 3Dmol.js v3.0.0 ---------- */
export function load3DmolLazy() {
  if (typeof window !== 'undefined' && window.$3Dmol) return Promise.resolve(window.$3Dmol);
  if (threeDMolPromise) return threeDMolPromise;

  threeDMolPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/3Dmol/3.0.0/3Dmol-min.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.onload = () => (window.$3Dmol ? resolve(window.$3Dmol) : reject(new Error('3Dmol loaded without global')));
    s.onerror = () => reject(new Error('Offline — 3Dmol.js CDN unreachable'));
    document.head.appendChild(s);
  });
  return threeDMolPromise;
}

export const STEREO_3D_MODELS = [
  {
    id: 'lactic-r',
    title: '(R)-Lactic Acid vs Mirror (S)-Lactic Acid',
    note: '4 different groups on chiral C (–H, –OH, –CH₃, –COOH). Mirror image is non-superimposable!',
    xyz: `12
(R)-Lactic acid
C  0.000  0.000  0.000
H  0.000  0.000  1.090
O  1.340  0.000 -0.450
H  1.860  0.710 -0.050
C -0.780  1.240 -0.450
H -1.840  1.050 -0.250
H -0.650  1.450 -1.510
H -0.420  2.100  0.110
C -0.620 -1.280 -0.510
O -0.050 -2.350 -0.450
O -1.860 -1.120 -1.040
H -2.200 -1.980 -1.300`,
    mirrorX: true
  },
  {
    id: 'but2ene-trans',
    title: 'trans-But-2-ene (E) — Zero Net Dipole',
    note: 'Identical methyl groups on opposite sides of rigid C=C π-bond (restricted rotation!).',
    xyz: `12
trans-but-2-ene
C -0.665  0.000  0.000
C  0.665  0.000  0.000
H -1.200 -0.940  0.000
H  1.200  0.940  0.000
C -1.480  1.270  0.000
H -2.550  1.060  0.000
H -1.240  1.850  0.890
H -1.240  1.850 -0.890
C  1.480 -1.270  0.000
H  2.550 -1.060  0.000
H  1.240 -1.850  0.890
H  1.240 -1.850 -0.890`,
    mirrorX: false
  },
  {
    id: 'but2ene-cis',
    title: 'cis-But-2-ene (Z) — Higher BP & Polar',
    note: 'Both methyl groups on same side → dipole adds up (μ = 0.33 D), slightly less stable than trans.',
    xyz: `12
cis-but-2-ene
C -0.665  0.000  0.000
C  0.665  0.000  0.000
H -1.200 -0.940  0.000
H  1.200 -0.940  0.000
C -1.480  1.270  0.000
H -2.550  1.060  0.000
H -1.240  1.850  0.890
H -1.240  1.850 -0.890
C  1.480  1.270  0.000
H  2.550  1.060  0.000
H  1.240  1.850  0.890
H  1.240  1.850 -0.890`,
    mirrorX: false
  }
];

function flipXyzMirror(xyz) {
  const lines = xyz.trim().split('\n');
  const out = lines.slice(0, 2);
  for (let i = 2; i < lines.length; i++) {
    const parts = lines[i].trim().split(/\s+/);
    if (parts.length >= 4) {
      parts[1] = String(-parseFloat(parts[1])).slice(0, 7);
      out.push(`${parts[0]}  ${parts[1]}  ${parts[2]}  ${parts[3]}`);
    }
  }
  return out.join('\n');
}

export async function mount3DMolecule(containerEl, model, showMirror = false) {
  if (!containerEl) return false;
  const $3Dmol = await load3DmolLazy();
  containerEl.innerHTML = '';
  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  const bg = theme === 'dark' ? '#0F172A' : theme === 'sepia' ? '#FBF7EC' : '#F8F7F4';
  const viewer = $3Dmol.createViewer(containerEl, { backgroundColor: bg });
  const data = showMirror ? flipXyzMirror(model.xyz) : model.xyz;
  viewer.addModel(data, 'xyz');
  viewer.setStyle({}, { stick: { radius: 0.16, colorscheme: 'Jmol' }, sphere: { scale: 0.28, colorscheme: 'Jmol' } });
  viewer.zoomTo();
  viewer.spin('y', 0.45);
  viewer.render();
  return true;
}

/* ---------- 4. Chart.js v4.6.4 Wrapper ---------- */
export function renderBarChartJS(canvasId, { labels, values, label, colors }) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof window === 'undefined' || !window.Chart) return false;

  if (chartInstances.has(canvasId)) {
    try { chartInstances.get(canvasId).destroy(); } catch { /* ignore */ }
  }

  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  const txtColor = theme === 'dark' ? '#CBD5E1' : theme === 'sepia' ? '#2C2418' : '#3F3F46';
  const gridColor = theme === 'dark' ? 'rgba(148,163,184,0.16)' : 'rgba(24,24,27,0.08)';
  const accent = theme === 'dark' ? '#2DD4BF' : '#0F766E';

  const chart = new window.Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: label || 'Value',
        data: values,
        backgroundColor: colors || accent,
        borderRadius: 6,
        maxBarThickness: 42
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: txtColor, font: { size: 11 } }, grid: { display: false } },
        y: { ticks: { color: txtColor, font: { size: 11 } }, grid: { color: gridColor }, beginAtZero: true }
      }
    }
  });
  chartInstances.set(canvasId, chart);
  return true;
}

/* ---------- 5. Subtle canvas-confetti Victory Burst ---------- */
export function fireVictoryConfetti() {
  if (typeof window === 'undefined' || typeof window.confetti !== 'function') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  window.confetti({
    particleCount: 55,
    spread: 65,
    origin: { y: 0.72 },
    colors: ['#0F766E', '#2DD4BF', '#B45309', '#FBBF24', '#15803D'],
    disableForReducedMotion: true
  });
}

/* ---------- 6. Anime.js v5.1.0 Stagger Reveal (Graceful Fallback) ---------- */
export async function animateStaggerCards(selector) {
  if (typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  try {
    if (!animePromise) {
      animePromise = import('https://cdn.jsdelivr.net/npm/animejs@5.1.0/dist/bundles/anime.esm.min.js').catch(() => null);
    }
    const mod = await animePromise;
    if (mod?.animate) {
      mod.animate(els, {
        opacity: [0.01, 1],
        translateY: [10, 0],
        duration: 380,
        delay: mod.stagger ? mod.stagger(35) : 0,
        ease: 'outCubic'
      });
    }
  } catch {
    /* keep cards instantly visible offline */
  }
}
