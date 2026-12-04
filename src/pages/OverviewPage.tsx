import React, { useState } from 'react';
import { Activity, ArrowRight, BookOpen, Dna, Search, Stethoscope, Table2 } from 'lucide-react';
import { CH71_MODULES } from '../data/chapter71';
import { CH72_MODULES } from '../data/chapter72';
import { ALL_MODULES, StudyProgress } from '../utils/progress';
import { searchPart3 } from '../data/searchIndex';

interface OverviewPageProps {
  progress: StudyProgress;
  onNavigate: (route: string) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({ progress, onNavigate }) => {
  const [quickQuery, setQuickQuery] = useState('');
  const quickHits = quickQuery.trim() ? searchPart3(quickQuery).slice(0, 6) : [];
  const masteredCount = progress.masteredModules.length;
  const solvedCount = Object.keys(progress.solvedCases).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow">Harrison&rsquo;s Principles of Internal Medicine · 22nd Edition · Part 3</span>
        <h1>Pharmacology &amp; Pharmacogenomics</h1>
        <p className="lead">
          An interactive MD-level study platform encapsulating 100% of Part 3 (Chapters 71 &amp; 72, pp. 483–495,
          Dan Roden)—connecting quantitative pharmacokinetics, receptor pharmacodynamics, drug interactions, ADRs,
          and genomic precision medicine.
        </p>
      </header>

      {/* KPI Mastery Strip */}
      <section className="grid-4" aria-label="Study progress overview">
        <div className="card">
          <div className="kpi-label">Modules Mastered</div>
          <div className="kpi-value tabular-nums overview-kpi-val" style={{ color: 'var(--ch71-accent)' }}>
            {masteredCount} / {ALL_MODULES.length}
          </div>
          <div className="progress-mini-bar">
            <div
              className="progress-mini-fill"
              style={{ width: `${Math.round((masteredCount / ALL_MODULES.length) * 100)}%` }}
            />
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Clinical Cases Solved</div>
          <div className="kpi-value tabular-nums overview-kpi-val" style={{ color: 'var(--ch72-accent)' }}>
            {solvedCount} / 12
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4 }}>Bedside reasoning vignettes</div>
        </div>
        <div className="card">
          <div className="kpi-label">Interactive Simulators</div>
          <div className="kpi-value tabular-nums overview-kpi-val">
            6 Labs
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4 }}>Live PK / PD / PGx models</div>
        </div>
        <div className="card">
          <div className="kpi-label">Textbook Figures &amp; Tables</div>
          <div className="kpi-value tabular-nums overview-kpi-val">
            6 Figs · 2 Tbl
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4 }}>3× plates &amp; verbatim tables</div>
        </div>
      </section>

      {/* Instant Lookup Bar */}
      <section className="card" aria-label="Quick drug or pharmacogene lookup">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: quickHits.length ? 12 : 0 }}>
          <Search size={18} style={{ color: 'var(--ch71-accent)', flexShrink: 0 }} aria-hidden="true" />
          <input
            id="overview-quick-search"
            name="quickSearch"
            type="search"
            className="input"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Instant lookup: warfarin, clopidogrel, CYP2D6, SLCO1B1, normeperidine, HLA-B*57:01…"
            aria-label="Instant lookup across Part 3"
          />
        </div>
        {quickHits.length > 0 && (
          <div className="grid-2">
            {quickHits.map((hit) => (
              <button
                key={hit.id}
                type="button"
                className="case-option"
                onClick={() => onNavigate(hit.route)}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge-teal">{hit.category}</span>
                    <strong>{hit.title}</strong>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 3 }}>{hit.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Part 3 Concept Map */}
      <section className="stack-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
          <h2>Part 3 Architecture: Dose → Target → Clinical Outcome</h2>
          <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Click any node to jump directly to that module</span>
        </div>
        <div className="concept-map-wrap">
          <svg
            viewBox="0 0 880 215"
            className="sim-svg"
            style={{ minWidth: 620 }}
            role="img"
            aria-label="Interactive Part 3 pharmacology pathway map"
          >
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
            </defs>

            {/* Arrows */}
            <line x1="158" y1="68" x2="205" y2="68" stroke="var(--ink-muted)" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="355" y1="68" x2="405" y2="68" stroke="var(--ink-muted)" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="555" y1="68" x2="605" y2="68" stroke="var(--ink-muted)" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="755" y1="68" x2="778" y2="68" stroke="var(--ink-muted)" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="280" y1="106" x2="280" y2="136" stroke="var(--ch72-accent)" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="480" y1="106" x2="480" y2="136" stroke="var(--ch72-accent)" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* Top Row: Ch. 71 */}
            <g className="concept-node" onClick={() => onNavigate('#/ch71/foundations')}>
              <rect x="12" y="28" width="146" height="76" rx="10" fill="var(--ch71-accent-soft)" stroke="var(--ch71-accent)" strokeWidth="1.8" />
              <text x="85" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">1. Drug &amp; Dose</text>
              <text x="85" y="72" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">Risk vs Benefit</text>
              <text x="85" y="88" textAnchor="middle" fontSize="11" fill="var(--ch71-accent)">Ch. 71 Foundations</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch71/pharmacokinetics')}>
              <rect x="208" y="28" width="146" height="76" rx="10" fill="var(--ch71-accent-soft)" stroke="var(--ch71-accent)" strokeWidth="1.8" />
              <text x="281" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">2. Pharmacokinetics</text>
              <text x="281" y="72" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">ADME · First-Pass · t½</text>
              <text x="281" y="88" textAnchor="middle" fontSize="11" fill="var(--ch71-accent)">Conc. vs Time</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch71/pharmacodynamics')}>
              <rect x="408" y="28" width="146" height="76" rx="10" fill="var(--ch71-accent-soft)" stroke="var(--ch71-accent)" strokeWidth="1.8" />
              <text x="481" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">3. Pharmacodynamics</text>
              <text x="481" y="72" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">Target · Milieu · TDM</text>
              <text x="481" y="88" textAnchor="middle" fontSize="11" fill="var(--ch71-accent)">Effect vs Conc.</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch71/populations-interactions')}>
              <rect x="608" y="28" width="146" height="76" rx="10" fill="var(--surface-alt)" stroke="var(--hairline-strong)" strokeWidth="1.8" />
              <text x="681" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">4. Disease &amp; DDIs</text>
              <text x="681" y="72" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">Renal · Liver · HF · Age</text>
              <text x="681" y="88" textAnchor="middle" fontSize="11" fill="var(--ch71-accent)">Tables 71-1 &amp; 71-2</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch71/adrs-development')}>
              <rect x="780" y="28" width="90" height="76" rx="10" fill="var(--ch71-danger-soft)" stroke="var(--ch71-danger)" strokeWidth="1.8" />
              <text x="825" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">5. ADRs</text>
              <text x="825" y="74" textAnchor="middle" fontSize="10.5" fill="var(--ink-muted)">Type A / B</text>
              <text x="825" y="90" textAnchor="middle" fontSize="10.5" fill="var(--ch71-danger)">&amp; R&amp;D</text>
            </g>

            {/* Bottom Row: Ch. 72 Genomics */}
            <g className="concept-node" onClick={() => onNavigate('#/ch72/pk-genes')}>
              <rect x="170" y="140" width="220" height="62" rx="10" fill="var(--ch72-accent-soft)" stroke="var(--ch72-accent)" strokeWidth="1.8" />
              <text x="280" y="164" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">Ch. 72: PK Pharmacogenes</text>
              <text x="280" y="184" textAnchor="middle" fontSize="11" fill="var(--ch72-accent)">CYP2D6 · CYP2C19 · TPMT · SLCO1B1</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch72/pd-immune-oncology')}>
              <rect x="410" y="140" width="230" height="62" rx="10" fill="var(--ch72-accent-soft)" stroke="var(--ch72-accent)" strokeWidth="1.8" />
              <text x="525" y="164" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">Ch. 72: PD, HLA &amp; Oncology</text>
              <text x="525" y="184" textAnchor="middle" fontSize="11" fill="var(--ch72-accent)">VKORC1 · G6PD · HLA-B*57:01 · BRAF</text>
            </g>

            <g className="concept-node" onClick={() => onNavigate('#/ch72/clinical-practice')}>
              <rect x="665" y="140" width="205" height="62" rx="10" fill="var(--surface-alt)" stroke="var(--ch72-accent)" strokeWidth="1.8" />
              <text x="767" y="164" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">Clinical EHR &amp; Trials</text>
              <text x="767" y="184" textAnchor="middle" fontSize="11" fill="var(--ch72-accent)">POC vs Preemptive · PCSK9</text>
            </g>
          </svg>
        </div>
      </section>

      {/* Chapter 71 & 72 Module Launchers */}
      <section className="grid-2">
        <div className="card stack-md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-teal">Chapter 71 · pp. 483–491</span>
            <BookOpen size={18} style={{ color: 'var(--ch71-accent)' }} aria-hidden="true" />
          </div>
          <div>
            <h2>Principles of Clinical Pharmacology</h2>
            <p className="lead" style={{ fontSize: 14, marginTop: 4 }}>
              5 interactive modules covering disposition, steady-state math, organ dysfunction, drug interactions, ADRs,
              and modern drug development.
            </p>
          </div>
          <div className="stack-sm">
            {CH71_MODULES.map((m) => {
              const done = progress.masteredModules.includes(`ch71/${m.id}`);
              return (
                <a
                  key={m.id}
                  href={`#/ch71/${m.id}`}
                  className="case-option"
                  style={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.shortTitle}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{m.pages}</div>
                  </div>
                  <span className={`badge ${done ? 'badge-ok' : ''}`}>{done ? 'Mastered' : 'Study'}</span>
                </a>
              );
            })}
          </div>
          <a href="#/ch71/foundations" className="btn btn-primary">
            <span>Open Chapter 71</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="card stack-md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-indigo">Chapter 72 · pp. 491–495</span>
            <Dna size={18} style={{ color: 'var(--ch72-accent)' }} aria-hidden="true" />
          </div>
          <div>
            <h2>Pharmacogenomics</h2>
            <p className="lead" style={{ fontSize: 14, marginTop: 4 }}>
              4 interactive modules covering GWAS vs candidate genes, CYP/transferase/transporter polymorphisms, HLA ADRs,
              and preemptive EHR trials.
            </p>
          </div>
          <div className="stack-sm">
            {CH72_MODULES.map((m) => {
              const done = progress.masteredModules.includes(`ch72/${m.id}`);
              return (
                <a
                  key={m.id}
                  href={`#/ch72/${m.id}`}
                  className="case-option"
                  style={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.shortTitle}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{m.pages}</div>
                  </div>
                  <span className={`badge ${done ? 'badge-ok' : ''}`}>{done ? 'Mastered' : 'Study'}</span>
                </a>
              );
            })}
          </div>
          <a href="#/ch72/principles" className="btn btn-ch72">
            <span>Open Chapter 72</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Studio Shortcuts */}
      <section className="grid-3">
        <a href="#/labs" className="card stack-sm" style={{ color: 'inherit' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={18} style={{ color: 'var(--ch71-accent)' }} aria-hidden="true" />
            <h3>Quantitative Simulation Studio</h3>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>
            Manipulate all 6 PK/PD/PGx simulators side by side with Harrison&rsquo;s original figure logic.
          </p>
        </a>
        <a href="#/tables" className="card stack-sm" style={{ color: 'inherit' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Table2 size={18} style={{ color: 'var(--ch71-accent)' }} aria-hidden="true" />
            <h3>Tables 71-1, 71-2 &amp; DDI Checker</h3>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>
            Search every CYP/transporter pathway, check 27 drug-drug &amp; drug-gene pairs, and browse 30 pharmacogenes.
          </p>
        </a>
        <a href="#/cases" className="card stack-sm" style={{ color: 'inherit' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Stethoscope size={18} style={{ color: 'var(--ch72-accent)' }} aria-hidden="true" />
            <h3>12 MD Cases &amp; Figure Atlas</h3>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>
            Test bedside clinical pharmacology reasoning and inspect all 6 high-DPI textbook plates.
          </p>
        </a>
      </section>
    </div>
  );
};
