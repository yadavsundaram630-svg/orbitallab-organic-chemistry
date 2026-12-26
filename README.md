# OrbitalLab — Organic Chemistry Mastery (NEET UG & UP Board)

100% static, zero-cost, offline-capable Progressive Web App (PWA) covering Class 11–12 Organic Chemistry (**NMC Units 13–20 / UP Board Class 12 Units 6–10**; deleted chapters excluded).

## Key Features
- **3 Clean Academic Themes**: Lab Paper (Light), Midnight Slate (Dark), and Warm Sepia Book.
- **Full-Syllabus Database (58 structured cards)**: Units 13–20 synced against NCERT & Drive Class Notes with `[NCERT Core]`, `[Notes Extra / Trick]`, and `[Conflict / Verify Alert]` tags.
- **Strict Desi Ma'am Hinglish Voice Coach**: Free browser Web Speech API (`hi-IN` / `en-IN` preference) with 3 modes (`Strict Ma'am` / `Friendly Didi` / `Silent Mode`), 3-strike progressive escalation, `R` key 3-angle Re-Explain cycle, and Feynman **"Teacher Ban Jao"** drill.
- **6 Concept Simulators + 3D Stereo Flip Lab**: Ea energy curves, Reagent Fork view, Chemo-Selectivity boss mode, Directing Glow + α-H counter, Stereochemistry tracker, Property trend sliders (Chart.js), and lazy-loaded **3Dmol.js v3.0.0** enantiomer mirror view.
- **2D Structures & Equations**: **SmilesDrawer v2.4.2** (with inline 120° SVG offline fallback) + **KaTeX v0.19.1 + mhchem**.
- **Exam Mastery Tools**: 9×9 BFS Conversion Matrix, Retrosynthesis Lab, Twin Names Duel, NCERT Word-Swap Trainer, Quantitative & Isomer Math Engine (DU, 2ⁿ/meso, Dumas, Kjeldahl, Carius), Skeletal Canvas, 45-Q Hard Mock (`+4/−1`, Confidence Tags, Blind-Spot Matrix), 3-Min Boss Rush, True SM-2 Mistake Vault, UP Board 5-Mark Rubrics, A4 Print Spider-Web Cheat Sheets, and JSON Backup/Restore.
- **Automated Audit**: Run `node tests/chemistry_audit.mjs` (2,107 assertions verifying 320 generated questions, 72/72 BFS routes, SMILES validity, and all 25 chemistry accuracy guardrails).

## Host on GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your live offline-installable PWA will be ready at `https://yadavsundaram630-svg.github.io/orbitallab-organic-chemistry/`.
