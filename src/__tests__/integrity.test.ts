// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { syncThemeColor } from '../utils/theme';
import { FIGURES } from '../data/figures';
import {
  INTERACTION_PAIRS,
  PHARMACOGENE_COMPENDIUM,
  TABLE_71_1_ROWS,
  TABLE_71_2_ROWS,
} from '../data/tables';
import { CH71_DATA, CH71_MODULES } from '../data/chapter71';
import { CH72_DATA, CH72_MODULES } from '../data/chapter72';
import { CLINICAL_CASES } from '../data/cases';

describe('Theme & Device Helpers', () => {
  it('syncThemeColor updates meta[name="theme-color"] from --page-bg in light and dark themes', () => {
    document.head.innerHTML = `
      <meta name="theme-color" content="#000000" />
      <style>
        :root { --page-bg: #F6F3EC; }
        :root[data-theme='dark'] { --page-bg: #0D1318; }
      </style>
    `;
    document.documentElement.dataset.theme = 'light';
    syncThemeColor(document.documentElement);
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#F6F3EC');

    document.documentElement.dataset.theme = 'dark';
    syncThemeColor(document.documentElement);
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#0D1318');
  });
});

describe('Textbook Figure Plates (1x, 2x, 3x)', () => {
  it('contains all 6 figures in public/figures with non-empty 1x, 2x, 3x PNG files', () => {
    expect(FIGURES).toHaveLength(6);
    const figDir = path.resolve(__dirname, '../../public/figures');
    for (const fig of FIGURES) {
      for (const scale of ['1x', '2x', '3x'] as const) {
        const filePath = path.join(figDir, `${fig.id}@${scale}.png`);
        expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
        const stat = fs.statSync(filePath);
        expect(stat.size).toBeGreaterThan(5000);
      }
    }
  });
});

describe('Harrison Part 3 Curriculum Completeness', () => {
  it('reproduces Table 71-1 with 9 enzymes and 2 transporters (11 rows)', () => {
    const enzymes = TABLE_71_1_ROWS.filter((r) => r.category === 'Enzyme');
    const transporters = TABLE_71_1_ROWS.filter((r) => r.category === 'Transporter');
    expect(enzymes).toHaveLength(9);
    expect(transporters).toHaveLength(2);
    expect(TABLE_71_1_ROWS).toHaveLength(11);
  });

  it('reproduces Table 71-2 with all 3 interaction categories and 11 mechanisms', () => {
    expect(TABLE_71_2_ROWS).toHaveLength(11);
    const categories = new Set(TABLE_71_2_ROWS.map((r) => r.categoryShort));
    expect(categories).toEqual(new Set(['PK Decreased', 'PK Increased', 'Pharmacodynamic']));
  });

  it('includes all 5 Ch. 71 modules, 6 Ch. 71 Further Reading citations, and 4 Ch. 72 modules + 5 Further Reading citations', () => {
    expect(CH71_MODULES).toHaveLength(5);
    expect(CH71_DATA.furtherReading).toHaveLength(6);
    expect(CH71_DATA.summary.principles).toHaveLength(8);
    expect(CH71_DATA.adrs.immunologicMechanisms).toHaveLength(9);

    expect(CH72_MODULES).toHaveLength(4);
    expect(CH72_DATA.furtherReading).toHaveLength(5);
    expect(CH72_DATA.summary).toHaveLength(4);
  });

  it('includes 12 valid clinical cases and rich interaction/gene compendia', () => {
    expect(CLINICAL_CASES).toHaveLength(12);
    for (const c of CLINICAL_CASES) {
      expect(c.options.some((o) => o.id === c.correctOptionId)).toBe(true);
      expect(c.sourceRoute.startsWith('#/')).toBe(true);
    }
    expect(INTERACTION_PAIRS.length).toBeGreaterThanOrEqual(26);
    expect(PHARMACOGENE_COMPENDIUM.length).toBeGreaterThanOrEqual(28);
  });
});
