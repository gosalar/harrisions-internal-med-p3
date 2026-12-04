# Harrison's 22e — Part 3: Pharmacology (`harrisions-internal-med-p3`)

An interactive MD-level clinical pharmacology & pharmacogenomics study platform built strictly from **Harrison's Principles of Internal Medicine, 22nd Edition, Part 3 (Chapters 71 & 72, pp. 483–495)** by Dan Roden.

## Features
- **Complete Chapter 71 & Chapter 72 Coverage**: All subsections, clinical pearls, dose-selection principles, ADR mechanisms, GWAS/candidate gene studies, clinical trials, summaries, and Further Reading citations.
- **6 Quantitative Interactive Simulators**:
  1. Therapeutic Ratio & Safety Window (`Fig. 71-1`)
  2. Single-Dose 1- & 2-Compartment PK & Bioavailability (`Fig. 71-2`)
  3. First-Pass Anatomy & Presystemic Extraction Explorer (`Fig. 71-3`)
  4. Steady-State Accumulation, Loading Dose & Zero-Order Kinetics (`Fig. 71-4`)
  5. Blood-Brain Barrier P-gp Efflux & Protein Binding Calculator (`Fig. 71-5`)
  6. CYP2D6 Population Pharmacogenomics & Phenocopying Lab (`Fig. 72-1`)
- **Interactive Tables & Tools**: Searchable verbatim Table 71-1 & Table 71-2, Drug-Drug & Drug-Gene Interaction Checker, Master Ch. 72 Pharmacogene Compendium, 12 MD-level Clinical Cases, Original Figure Atlas (`1x/2x/3x` retina plates), and Global `Ctrl+K` Search.
- **5-Device Responsive & Safe-Area Support**: Optimized for Galaxy S26 Ultra (portrait & landscape rail), iPhone 12 (portrait & landscape rail), Galaxy Tab S9 11", MSI Bravo 15 B5DD (125% & 150%), and 24" 1080p monitors, with Light/Dark themes.

## Local Development

```bash
npm install
npm run dev
```

## Extracting High-DPI Textbook Figures

If you need to regenerate `public/figures/*.png` from `../references/Harrisons 22e Parts/Part 03 - Pharmacology.pdf`:

```bash
python scripts/extract_figures.py
```

## Testing & Production Build

```bash
npm test
npm run build
```

## GitHub Pages Deployment

The Vite config uses `base: './'` and HashRouter (`#/...`) so `dist/` deploys cleanly to any GitHub Pages repository subpath or custom domain. A ready-to-use workflow is included in `.github/workflows/deploy.yml`.
