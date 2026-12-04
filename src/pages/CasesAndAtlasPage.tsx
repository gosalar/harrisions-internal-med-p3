import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { CLINICAL_CASES } from '../data/cases';
import { FIGURES, FigureMeta } from '../data/figures';
import { FigureCard } from '../components/common/FigureCard';

interface CasesAndAtlasPageProps {
  solvedCases: Record<string, string>;
  onAnswerCase: (caseId: string, optionId: string) => void;
  onResetCases: () => void;
  onZoomFigure: (fig: FigureMeta) => void;
}

export const CasesAndAtlasPage: React.FC<CasesAndAtlasPageProps> = ({
  solvedCases,
  onAnswerCase,
  onResetCases,
  onZoomFigure,
}) => {
  const [subTab, setSubTab] = useState<'cases' | 'atlas'>('cases');
  const [caseFilter, setCaseFilter] = useState<'ALL' | '71' | '72' | 'UNSOLVED'>('ALL');

  const filteredCases = CLINICAL_CASES.filter((c) => {
    if (caseFilter === '71') return c.chapter === '71';
    if (caseFilter === '72') return c.chapter === '72';
    if (caseFilter === 'UNSOLVED') return !solvedCases[c.id];
    return true;
  });

  const correctCount = CLINICAL_CASES.filter((c) => solvedCases[c.id] === c.correctOptionId).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow eyebrow-ch72">Bedside Synthesis &amp; Visual Plates · Part 3</span>
        <h1>Clinical Reasoning Cases &amp; Original Figure Atlas</h1>
        <p className="lead">
          Apply Harrison&rsquo;s Chapters 71 &amp; 72 principles across 12 MD-level clinical vignettes and inspect all 6
          high-DPI extracted textbook figures.
        </p>
      </header>

      <div className="tab-strip" role="tablist" aria-label="Cases or Figure Atlas">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'cases'}
          className={`tab-btn ${subTab === 'cases' ? 'active-ch72' : ''}`}
          onClick={() => setSubTab('cases')}
        >
          Clinical Cases ({Object.keys(solvedCases).length}/12)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'atlas'}
          className={`tab-btn ${subTab === 'atlas' ? 'active' : ''}`}
          onClick={() => setSubTab('atlas')}
        >
          Figure Atlas (6 Plates)
        </button>
      </div>

      {subTab === 'cases' && (
        <div className="stack-md">
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="hotspot-list">
              {(
                [
                  { id: 'ALL', label: 'All 12 Cases' },
                  { id: '71', label: 'Ch. 71 (PK / PD / ADR)' },
                  { id: '72', label: 'Ch. 72 (Genomics)' },
                  { id: 'UNSOLVED', label: 'Unsolved Only' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`chip-btn btn-sm ${caseFilter === f.id ? 'active-ch72' : ''}`}
                  onClick={() => setCaseFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="badge badge-ok tabular-nums">Score: {correctCount} / 12</span>
              {Object.keys(solvedCases).length > 0 && (
                <button type="button" className="btn btn-sm" onClick={onResetCases}>
                  Reset Answers
                </button>
              )}
            </div>
          </div>

          {filteredCases.map((c) => {
            const chosen = solvedCases[c.id];
            const isAnswered = Boolean(chosen);
            const isRight = chosen === c.correctOptionId;

            return (
              <article key={c.id} className="card stack-md">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className={`badge ${c.chapter === '72' ? 'badge-indigo' : 'badge-teal'}`}>
                      Case {c.number} · Ch. {c.chapter}
                    </span>
                    <h2 style={{ fontSize: 18 }}>{c.title}</h2>
                  </div>
                  <a href={c.sourceRoute} className="btn btn-sm">{c.sourceLabel}</a>
                </div>

                <p style={{ margin: 0 }}>{c.vignette}</p>
                <div style={{ fontWeight: 700 }}>{c.question}</div>

                <div className="stack-sm">
                  {c.options.map((opt) => {
                    const selectedThis = chosen === opt.id;
                    const showCorrect = isAnswered && opt.id === c.correctOptionId;
                    const showWrong = isAnswered && selectedThis && opt.id !== c.correctOptionId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`case-option ${showCorrect ? 'correct' : showWrong ? 'incorrect' : ''}`}
                        onClick={() => onAnswerCase(c.id, opt.id)}
                      >
                        <strong style={{ fontFamily: 'var(--font-mono)' }}>{opt.id.toUpperCase()}.</strong>
                        <span style={{ flex: 1 }}>{opt.label}</span>
                        {showCorrect && <CheckCircle2 size={18} style={{ color: 'var(--ok-color)', flexShrink: 0 }} />}
                        {showWrong && <XCircle size={18} style={{ color: 'var(--ch71-danger)', flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className={`callout ${isRight ? '' : 'callout-danger'} stack-sm`}>
                    <div className="callout-title">
                      {isRight ? 'Correct Mechanistic Reasoning' : 'Review the Underlying Harrison’s Mechanism'}
                    </div>
                    <p style={{ margin: 0, fontSize: 14 }}>{c.explanation}</p>
                    <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>Clinical Pearl: {c.pearl}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {subTab === 'atlas' && (
        <div className="grid-2">
          {FIGURES.map((fig) => (
            <FigureCard key={fig.id} figure={fig} onZoom={onZoomFigure} />
          ))}
        </div>
      )}
    </div>
  );
};
