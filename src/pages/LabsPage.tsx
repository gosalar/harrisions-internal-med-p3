import React from 'react';
import { FIGURES, FigureMeta } from '../data/figures';
import { FigureCard } from '../components/common/FigureCard';
import { TherapeuticIndexSim } from '../components/simulators/TherapeuticIndexSim';
import { SingleDosePkSim } from '../components/simulators/SingleDosePkSim';
import { FirstPassAnatomyExplorer } from '../components/simulators/FirstPassAnatomyExplorer';
import { SteadyStateSim } from '../components/simulators/SteadyStateSim';
import { BbbPgpAndBindingSim } from '../components/simulators/BbbPgpAndBindingSim';
import { Cyp2d6GenomicsSim } from '../components/simulators/Cyp2d6GenomicsSim';

interface LabsPageProps {
  activeLabId: string;
  onSelectLab: (labId: string) => void;
  onZoomFigure: (fig: FigureMeta) => void;
}

const LAB_DEFS = [
  { id: 'therapeutic-index', short: '1. Therapeutic Ratio', figId: 'fig-71-1' },
  { id: 'single-dose-pk', short: '2. Single-Dose PK', figId: 'fig-71-2' },
  { id: 'first-pass', short: '3. First-Pass', figId: 'fig-71-3' },
  { id: 'steady-state', short: '4. Steady State', figId: 'fig-71-4' },
  { id: 'bbb-pgp', short: '5. BBB P-gp & Binding', figId: 'fig-71-5' },
  { id: 'cyp2d6-pgx', short: '6. CYP2D6 Genomics', figId: 'fig-72-1' },
] as const;

export const LabsPage: React.FC<LabsPageProps> = ({ activeLabId, onSelectLab, onZoomFigure }) => {
  const current = LAB_DEFS.find((l) => l.id === activeLabId) ?? LAB_DEFS[0];
  const fig = FIGURES.find((f) => f.id === current.figId) ?? FIGURES[0];

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow">Simulation Studio · Chapters 71 &amp; 72</span>
        <h1>Quantitative Pharmacology Labs</h1>
        <p className="lead">
          Manipulate PK, PD, and pharmacogenomic parameters directly—paired with each original Harrison&rsquo;s 22e
          figure plate and direct jump links back to the chapter prose.
        </p>
      </header>

      <div className="tab-strip" role="tablist" aria-label="Interactive simulators">
        {LAB_DEFS.map((lab) => (
          <button
            key={lab.id}
            type="button"
            role="tab"
            aria-selected={lab.id === current.id}
            className={`tab-btn ${lab.id === current.id ? (lab.id === 'cyp2d6-pgx' ? 'active-ch72' : 'active') : ''}`}
            onClick={() => onSelectLab(lab.id)}
          >
            {lab.short}
          </button>
        ))}
      </div>

      {current.id === 'therapeutic-index' && <TherapeuticIndexSim />}
      {current.id === 'single-dose-pk' && <SingleDosePkSim />}
      {current.id === 'first-pass' && <FirstPassAnatomyExplorer />}
      {current.id === 'steady-state' && <SteadyStateSim />}
      {current.id === 'bbb-pgp' && <BbbPgpAndBindingSim />}
      {current.id === 'cyp2d6-pgx' && <Cyp2d6GenomicsSim />}

      <div className="stack-sm">
        <h2>Corresponding Textbook Plate &amp; Section</h2>
        <FigureCard figure={fig} onZoom={onZoomFigure} />
      </div>
    </div>
  );
};
