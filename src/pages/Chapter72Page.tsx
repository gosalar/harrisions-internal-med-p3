import React, { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { CH72_DATA, CH72_MODULES, Ch72ModuleId } from '../data/chapter72';
import { FIGURE_MAP, FigureMeta } from '../data/figures';
import { PHARMACOGENE_COMPENDIUM } from '../data/tables';
import { FigureCard } from '../components/common/FigureCard';
import { Cyp2d6GenomicsSim } from '../components/simulators/Cyp2d6GenomicsSim';

interface Chapter72PageProps {
  moduleId: Ch72ModuleId;
  masteredModules: string[];
  onToggleMastered: (key: string) => void;
  onZoomFigure: (fig: FigureMeta) => void;
}

export const Chapter72Page: React.FC<Chapter72PageProps> = ({
  moduleId,
  masteredModules,
  onToggleMastered,
  onZoomFigure,
}) => {
  const [selectedGeneFilter, setSelectedGeneFilter] = useState<string>('ALL');
  const currentMeta = CH72_MODULES.find((m) => m.id === moduleId) ?? CH72_MODULES[0];
  const fullKey = `ch72/${currentMeta.id}`;
  const isMastered = masteredModules.includes(fullKey);

  const pkGenesList = PHARMACOGENE_COMPENDIUM.filter((g) => g.domain === 'Pharmacokinetics');
  const filteredPkGenes =
    selectedGeneFilter === 'ALL'
      ? pkGenesList
      : pkGenesList.filter((g) => g.gene.toLowerCase().includes(selectedGeneFilter.toLowerCase()));

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow eyebrow-ch72">
          Chapter {CH72_DATA.chapterNumber} · {CH72_DATA.pages} · {CH72_DATA.author}
        </span>
        <h1>{CH72_DATA.title}</h1>
        <p className="lead">{currentMeta.subtitle}</p>
      </header>

      <div className="tab-strip" role="tablist" aria-label="Chapter 72 modules">
        {CH72_MODULES.map((mod) => (
          <a
            key={mod.id}
            href={`#/ch72/${mod.id}`}
            role="tab"
            aria-selected={mod.id === currentMeta.id}
            className={`tab-btn ${mod.id === currentMeta.id ? 'active-ch72' : ''}`}
          >
            {mod.shortTitle}
          </a>
        ))}
      </div>

      {/* MODULE 1: PRINCIPLES & GWAS */}
      {currentMeta.id === 'principles' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Pharmacogenetics vs. Pharmacogenomics</h2>
            {CH72_DATA.principles.intro.map((p, i) => (
              <p key={i} style={{ margin: 0 }}>{p}</p>
            ))}
            <div className="callout callout-ch72">
              <div className="callout-title">Online Supplemental Tables Notice</div>
              <div style={{ fontSize: 13.5 }}>{CH72_DATA.principles.onlineTablesNote}</div>
            </div>
            <div className="card-alt stack-sm">
              <h3>Study Designs (Chaps. 479 &amp; 480)</h3>
              <ul className="bullet-list">
                {CH72_DATA.principles.studyDesigns.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Types of Genetic Variants Influencing Drug Response</h2>
            <div className="grid-3">
              {CH72_DATA.principles.variantTypes.map((vt) => (
                <div key={vt.type} className="card-alt stack-sm">
                  <span className="badge badge-indigo">{vt.type}</span>
                  <p style={{ margin: 0, fontSize: 13.5 }}>{vt.mechanism}</p>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                    <strong>Assay note:</strong> {vt.assayCaveat}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid-2">
            <div className="card stack-sm">
              <h3>Candidate Gene Approaches</h3>
              <ul className="bullet-list">
                {CH72_DATA.principles.candidateVsGwas.candidate.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card stack-sm">
              <h3>Genome-Wide Association Studies (GWAS)</h3>
              <ul className="bullet-list">
                {CH72_DATA.principles.candidateVsGwas.gwas.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* MODULE 2: PK PHARMACOGENES */}
      {currentMeta.id === 'pk-genes' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Metabolizer Phenotypes, Diplotypes &amp; Phenocopying</h2>
            <ul className="bullet-list">
              {CH72_DATA.pkGenes.phenotypesIntro.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </section>

          <Cyp2d6GenomicsSim />
          <FigureCard figure={FIGURE_MAP['fig-72-1']} onZoom={onZoomFigure} />

          <section className="card stack-md">
            <h2>Major Pharmacokinetic Genes &amp; Drug Transporters</h2>
            <div className="grid-2">
              {CH72_DATA.pkGenes.geneSections.map((gs) => (
                <div key={gs.gene} className="card-alt stack-sm">
                  <span className="badge badge-indigo">{gs.gene}</span>
                  <ul className="bullet-list">
                    {gs.highlights.map((h, i) => (
                      <li key={i} style={{ fontSize: 13.5 }}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h3>Quick Filter: PK Pharmacogene Cards</h3>
              <div className="hotspot-list">
                {['ALL', 'CYP', 'TPMT', 'DPYD', 'SLCO1B1', 'NAT'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`chip-btn btn-sm ${selectedGeneFilter === f ? 'active-ch72' : ''}`}
                    onClick={() => setSelectedGeneFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid-3">
              {filteredPkGenes.map((g) => (
                <div key={g.id} className="card-alt stack-sm">
                  <strong>{g.gene}</strong>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{g.ancestryNote}</div>
                  <div style={{ fontSize: 13 }}>{g.clinicalImpact}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* MODULE 3: PD, IMMUNE & ONCOLOGY */}
      {currentMeta.id === 'pd-immune-oncology' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Genetic Variants Affecting Pharmacodynamics</h2>
            <ul className="bullet-list">
              {CH72_DATA.pdImmuneOncology.pdVariants.map((v, i) => (
                <li key={i}>{v}</li>
              ))}
            </ul>
          </section>

          <section className="card stack-md">
            <h2>Drug Interactions With Genetic Pathways of Disease</h2>
            <div className="grid-2">
              {CH72_DATA.pdImmuneOncology.diseasePathways.map((dp) => (
                <div key={dp.condition} className="card-alt stack-sm">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <strong>{dp.condition}</strong>
                    <span className="badge badge-warn">Trigger: {dp.trigger}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13.5 }}>{dp.effect}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid-2">
            <div className="card stack-sm">
              <h2>Immunologically Mediated Drug Reactions</h2>
              <div className="callout callout-danger">
                <div className="callout-title">HLA Necessary, Not Sufficient</div>
                <div style={{ fontSize: 14 }}>{CH72_DATA.pdImmuneOncology.immunologicAdrs}</div>
              </div>
            </div>
            <div className="card stack-sm">
              <h2>Tumor &amp; Infectious Agent Genomes</h2>
              {CH72_DATA.pdImmuneOncology.tumorAndPathogen.map((tp) => (
                <div key={tp.drug} className="card-alt" style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <strong>{tp.drug}</strong>
                    <span className="badge badge-indigo">{tp.target}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 3 }}>{tp.note}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* MODULE 4: CLINICAL PRACTICE & DRUG DISCOVERY */}
      {currentMeta.id === 'clinical-practice' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Incorporating Pharmacogenetics Into Clinical Practice</h2>
            <p style={{ margin: 0 }}>{CH72_DATA.clinicalPractice.implementationCriteria[0]}</p>
            <div className="grid-2">
              <div className="callout">
                <div className="callout-title">{CH72_DATA.clinicalPractice.pocVsPreemptive.poc.title}</div>
                <ol className="bullet-list">
                  {CH72_DATA.clinicalPractice.pocVsPreemptive.poc.steps.map((s) => (
                    <li key={s} style={{ fontSize: 13.5 }}>{s}</li>
                  ))}
                </ol>
              </div>
              <div className="callout callout-ch72">
                <div className="callout-title">{CH72_DATA.clinicalPractice.pocVsPreemptive.preemptive.title}</div>
                <ol className="bullet-list">
                  {CH72_DATA.clinicalPractice.pocVsPreemptive.preemptive.steps.map((s) => (
                    <li key={s} style={{ fontSize: 13.5 }}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="card-alt stack-sm">
              <h3>Implementation Challenges &amp; Guidelines</h3>
              <ul className="bullet-list">
                {CH72_DATA.clinicalPractice.challenges.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Developing Evidence That Pharmacogenetic Testing Alters Outcomes</h2>
            <div className="grid-2">
              {CH72_DATA.clinicalPractice.trialEvidence.map((tr) => (
                <div key={tr.title} className="card-alt stack-sm">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <strong>{tr.title}</strong>
                    <span className="badge badge-indigo">{tr.outcome}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13.5 }}>{tr.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <h2>Genetics &amp; Drug Development</h2>
            <p style={{ margin: 0 }}>{CH72_DATA.clinicalPractice.drugDevelopment.intro}</p>
            <div className="grid-3">
              {CH72_DATA.clinicalPractice.drugDevelopment.protectiveAlleles.map((pa) => (
                <div key={pa.gene} className="card-alt stack-sm">
                  <span className="badge badge-ok">{pa.gene}</span>
                  <p style={{ margin: 0, fontSize: 13.5 }}>{pa.story}</p>
                </div>
              ))}
            </div>
            <ul className="bullet-list">
              {CH72_DATA.clinicalPractice.drugDevelopment.cancerAndSystems.map((cs, i) => (
                <li key={i}>{cs}</li>
              ))}
            </ul>
          </section>

          <section className="card stack-md">
            <h2>Chapter 72 Summary</h2>
            <ul className="bullet-list">
              {CH72_DATA.summary.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <details className="accordion">
              <summary className="accordion-trigger">Further Reading (5 Harrison&rsquo;s Citations)</summary>
              <div className="accordion-body">
                <ul className="bullet-list" style={{ marginTop: 10 }}>
                  {CH72_DATA.furtherReading.map((ref) => (
                    <li key={ref} style={{ fontSize: 13.5 }}>{ref}</li>
                  ))}
                </ul>
              </div>
            </details>
          </section>
        </div>
      )}

      {/* Module Mastery Footer Bar */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <strong>{currentMeta.title}</strong>
          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Harrison&rsquo;s 22e Chapter 72 · {currentMeta.pages}</div>
        </div>
        <button
          type="button"
          className={`btn ${isMastered ? 'btn-ch72' : ''}`}
          onClick={() => onToggleMastered(fullKey)}
        >
          {isMastered ? <CheckCircle2 size={17} aria-hidden="true" /> : <Circle size={17} aria-hidden="true" />}
          <span>{isMastered ? 'Module Mastered' : 'Mark Module Mastered'}</span>
        </button>
      </div>
    </div>
  );
};
