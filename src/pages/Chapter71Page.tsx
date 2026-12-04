import React, { useState } from 'react';
import { CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { CH71_DATA, CH71_MODULES, Ch71ModuleId } from '../data/chapter71';
import { FIGURE_MAP, FigureMeta } from '../data/figures';
import { FigureCard } from '../components/common/FigureCard';
import { TherapeuticIndexSim } from '../components/simulators/TherapeuticIndexSim';
import { SingleDosePkSim } from '../components/simulators/SingleDosePkSim';
import { FirstPassAnatomyExplorer } from '../components/simulators/FirstPassAnatomyExplorer';
import { SteadyStateSim } from '../components/simulators/SteadyStateSim';
import { BbbPgpAndBindingSim } from '../components/simulators/BbbPgpAndBindingSim';

interface Chapter71PageProps {
  moduleId: Ch71ModuleId;
  masteredModules: string[];
  onToggleMastered: (key: string) => void;
  onZoomFigure: (fig: FigureMeta) => void;
}

export const Chapter71Page: React.FC<Chapter71PageProps> = ({
  moduleId,
  masteredModules,
  onToggleMastered,
  onZoomFigure,
}) => {
  const [activePopId, setActivePopId] = useState<string>('renal');
  const currentMeta = CH71_MODULES.find((m) => m.id === moduleId) ?? CH71_MODULES[0];
  const fullKey = `ch71/${currentMeta.id}`;
  const isMastered = masteredModules.includes(fullKey);
  const activePop =
    CH71_DATA.specialPopulations.find((p) => p.id === activePopId) ?? CH71_DATA.specialPopulations[0];

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow">Chapter {CH71_DATA.chapterNumber} · {CH71_DATA.pages} · {CH71_DATA.author}</span>
        <h1>{CH71_DATA.title}</h1>
        <p className="lead">{currentMeta.subtitle}</p>
      </header>

      {/* Module Switcher */}
      <div className="tab-strip" role="tablist" aria-label="Chapter 71 modules">
        {CH71_MODULES.map((mod) => (
          <a
            key={mod.id}
            href={`#/ch71/${mod.id}`}
            role="tab"
            aria-selected={mod.id === currentMeta.id}
            className={`tab-btn ${mod.id === currentMeta.id ? 'active' : ''}`}
          >
            {mod.shortTitle}
          </a>
        ))}
      </div>

      {/* MODULE 1: FOUNDATIONS */}
      {currentMeta.id === 'foundations' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Drug Action Variability: PK vs. PD</h2>
            {CH71_DATA.foundations.introParagraphs.map((p, i) => (
              <p key={i} style={{ margin: 0 }}>{p}</p>
            ))}
            <div className="grid-2">
              {CH71_DATA.foundations.pkVsPd.map((item) => (
                <div key={item.term} className="callout">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <strong>{item.term}</strong>
                    <span className="badge badge-teal">{item.equation}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--ink-muted)' }}>{item.definition}</p>
                </div>
              ))}
            </div>
            <div className="card-alt stack-sm">
              <h3>Two Core Goals of Clinical Pharmacology</h3>
              <ol className="bullet-list">
                {CH71_DATA.foundations.twoGoals.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ol>
              <p style={{ margin: '6px 0 0', fontSize: 14 }}>{CH71_DATA.foundations.unifyingFramework}</p>
            </div>
          </section>

          <section className="grid-2">
            <div className="card stack-sm">
              <h3>{CH71_DATA.foundations.systemsBiology.title}</h3>
              <ul className="bullet-list">
                {CH71_DATA.foundations.systemsBiology.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="card stack-sm">
              <h3>{CH71_DATA.foundations.globalConsiderations.title}</h3>
              <ul className="bullet-list">
                {CH71_DATA.foundations.globalConsiderations.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h2>{CH71_DATA.foundations.riskVsBenefit.title}</h2>
            <div className="grid-3">
              {CH71_DATA.foundations.riskVsBenefit.threeBenefits.map((b, idx) => (
                <div key={b} className="card-alt" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="numbered-badge">{idx + 1}</span>
                  <strong>{b}</strong>
                </div>
              ))}
            </div>
            <ul className="bullet-list">
              {CH71_DATA.foundations.riskVsBenefit.nuances.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
            <div className="callout callout-warn">
              <div className="callout-title">Common vs. Rare Adverse Effects</div>
              <div style={{ fontSize: 14 }}>{CH71_DATA.foundations.riskVsBenefit.adverseEffects}</div>
            </div>
            <div className="callout">
              <div className="callout-title">Therapeutic Index / Therapeutic Ratio / Therapeutic Window</div>
              <div style={{ fontSize: 14 }}>{CH71_DATA.foundations.riskVsBenefit.therapeuticIndex}</div>
            </div>
          </section>

          <TherapeuticIndexSim />
          <FigureCard figure={FIGURE_MAP['fig-71-1']} onZoom={onZoomFigure} />
        </div>
      )}

      {/* MODULE 2: PHARMACOKINETICS */}
      {currentMeta.id === 'pharmacokinetics' && (
        <div className="stack-lg">
          <div className="callout">
            <div className="callout-title">Drug Disposition (ADME)</div>
            <div style={{ fontSize: 14.5 }}>{CH71_DATA.pharmacokinetics.lead}</div>
          </div>

          <section className="card stack-md">
            <h2>{CH71_DATA.pharmacokinetics.absorption.title}</h2>
            <p style={{ margin: 0 }}>{CH71_DATA.pharmacokinetics.absorption.summary}</p>
            <div className="grid-2">
              <div className="card-alt stack-sm">
                <h3>Two Causes of Bioavailability &lt; 100%</h3>
                <ol className="bullet-list">
                  {CH71_DATA.pharmacokinetics.absorption.twoCausesOfIncompleteF.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ol>
              </div>
              <div className="card-alt stack-sm">
                <h3>“First-Pass” (Presystemic) Effect</h3>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacokinetics.absorption.firstPass}</p>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-muted)' }}>
              {CH71_DATA.pharmacokinetics.absorption.formulationNote}
            </p>
          </section>

          <FirstPassAnatomyExplorer />
          <FigureCard figure={FIGURE_MAP['fig-71-3']} onZoom={onZoomFigure} />

          <section className="grid-2">
            <div className="card stack-sm">
              <h3>{CH71_DATA.pharmacokinetics.drugTransport.title}</h3>
              <ul className="bullet-list">
                {CH71_DATA.pharmacokinetics.drugTransport.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="card stack-sm">
              <h3>{CH71_DATA.pharmacokinetics.drugMetabolism.title}</h3>
              <ul className="bullet-list">
                {CH71_DATA.pharmacokinetics.drugMetabolism.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h3>Clinical Implications of Reduced Bioavailability</h3>
            <div className="grid-3">
              {CH71_DATA.pharmacokinetics.reducedBioavailabilityCases.map((item) => (
                <div key={item.drug} className="card-alt stack-sm">
                  <span className="badge badge-teal">{item.drug}</span>
                  <p style={{ margin: 0, fontSize: 13.5 }}>{item.mechanism}</p>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>{item.clinicalAction}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <h2>{CH71_DATA.pharmacokinetics.halfLife.title}</h2>
            <ul className="bullet-list">
              {CH71_DATA.pharmacokinetics.halfLife.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </section>

          <SingleDosePkSim />
          <FigureCard figure={FIGURE_MAP['fig-71-2']} onZoom={onZoomFigure} />

          <SteadyStateSim />
          <FigureCard figure={FIGURE_MAP['fig-71-4']} onZoom={onZoomFigure} />

          <section className="card stack-md">
            <h2>{CH71_DATA.pharmacokinetics.distribution.title}</h2>
            <div className="callout">
              <div className="callout-title">Loading Doses</div>
              <div style={{ fontSize: 14 }}>{CH71_DATA.pharmacokinetics.distribution.loadingDose}</div>
            </div>
            <div className="card-alt stack-sm">
              <h3>Rate of Intravenous Drug Administration</h3>
              <ul className="bullet-list">
                {CH71_DATA.pharmacokinetics.distribution.ivRate.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="callout callout-warn">
              <div className="callout-title">Clinical Implications of Altered Protein Binding</div>
              <div style={{ fontSize: 14 }}>{CH71_DATA.pharmacokinetics.distribution.proteinBinding}</div>
            </div>
          </section>

          <section className="grid-2">
            <div className="card stack-sm">
              <h3>{CH71_DATA.pharmacokinetics.eliminationAndProdrugs.title}</h3>
              <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacokinetics.eliminationAndProdrugs.clearance}</p>
              <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 4 }}>Key Prodrugs Highlighted in Ch. 71:</div>
              <ul className="bullet-list">
                {CH71_DATA.pharmacokinetics.eliminationAndProdrugs.prodrugs.map((pr) => (
                  <li key={pr}>{pr}</li>
                ))}
              </ul>
              <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--ink-muted)' }}>
                {CH71_DATA.pharmacokinetics.eliminationAndProdrugs.reactiveNote}
              </p>
            </div>

            <div className="card stack-sm">
              <h3>{CH71_DATA.pharmacokinetics.highRiskPk.title}</h3>
              <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacokinetics.highRiskPk.summary}</p>
              {CH71_DATA.pharmacokinetics.highRiskPk.scenarios.map((sc) => (
                <div key={sc.label} className="callout callout-danger">
                  <div className="callout-title">{sc.label}</div>
                  <div style={{ fontSize: 13.5 }}>{sc.detail}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* MODULE 3: PHARMACODYNAMICS */}
      {currentMeta.id === 'pharmacodynamics' && (
        <div className="stack-lg">
          <section className="grid-2">
            <div className="card stack-sm">
              <h2>Time Course of Drug Action</h2>
              <ul className="bullet-list">
                {CH71_DATA.pharmacodynamics.timeCourse.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card stack-sm">
              <h2>Disease-Specific Effects &amp; Biologic Milieu</h2>
              <ul className="bullet-list">
                {CH71_DATA.pharmacodynamics.diseaseAndMilieu.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Four Principles of Dose Selection</h2>
            <div className="grid-2">
              {CH71_DATA.pharmacodynamics.fourPrinciples.map((pr) => (
                <div key={pr.num} className="card-alt stack-sm">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="numbered-badge">{pr.num}</span>
                    <h3>{pr.title}</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: 14 }}>{pr.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <h2>Failure of Efficacy &amp; TDM Timing</h2>
            <ul className="bullet-list">
              {CH71_DATA.pharmacodynamics.failureOfEfficacy.causes.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
            <div className="grid-3">
              {CH71_DATA.pharmacodynamics.failureOfEfficacy.monitoringTiming.map((m) => (
                <div key={m.drugClass} className="callout">
                  <div className="callout-title">{m.drugClass}</div>
                  <span className="badge badge-teal" style={{ marginBottom: 6 }}>{m.timing}</span>
                  <div style={{ fontSize: 13.5 }}>{m.rationale}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <h2>Concentration of Drugs in Plasma as a Guide to Therapy</h2>
            <div className="grid-2">
              <div className="card-alt stack-sm">
                <h3>Where TDM Succeeds vs. Fails</h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  <strong>Useful classes:</strong> {CH71_DATA.pharmacodynamics.plasmaAsGuide.usefulIn.join(', ')}.
                </p>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacodynamics.plasmaAsGuide.failsWhen}</p>
              </div>
              <div className="card-alt stack-sm">
                <h3>Dose Adjustment Rules</h3>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacodynamics.plasmaAsGuide.linearVsZeroOrder}</p>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.pharmacodynamics.plasmaAsGuide.doseVsInterval}</p>
              </div>
            </div>
          </section>

          <BbbPgpAndBindingSim />
          <FigureCard figure={FIGURE_MAP['fig-71-5']} onZoom={onZoomFigure} />
        </div>
      )}

      {/* MODULE 4: POPULATIONS & INTERACTIONS */}
      {currentMeta.id === 'populations-interactions' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Effects of Disease &amp; Age on Drug Concentration and Response</h2>
            <div className="hotspot-list" role="tablist" aria-label="Special populations">
              {CH71_DATA.specialPopulations.map((pop) => (
                <button
                  key={pop.id}
                  type="button"
                  role="tab"
                  aria-selected={pop.id === activePop.id}
                  className={`pill-btn ${pop.id === activePop.id ? 'active' : ''}`}
                  onClick={() => setActivePopId(pop.id)}
                >
                  {pop.title}
                </button>
              ))}
            </div>

            <div className="callout stack-sm">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0 }}>{activePop.title}</h3>
                <span className="badge badge-warn">{activePop.badge}</span>
              </div>
              <ul className="bullet-list">
                {activePop.keyRules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Interactions Between Drugs</h2>
            <ul className="bullet-list">
              {CH71_DATA.interactionsProse.principles.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href="#/tables?tab=t71-1" className="btn btn-primary">Explore Table 71-1 (CYPs &amp; Transporters)</a>
              <a href="#/tables?tab=t71-2" className="btn">Explore Table 71-2 (Drug Interactions)</a>
              <a href="#/tables?tab=checker" className="btn">Open Interactive DDI Checker</a>
            </div>
          </section>
        </div>
      )}

      {/* MODULE 5: ADRS & DRUG DEVELOPMENT */}
      {currentMeta.id === 'adrs-development' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h2>Adverse Drug Reactions: Type A vs. Type B &amp; Surveillance</h2>
            <div className="grid-2">
              <div className="callout">
                <div className="callout-title">{CH71_DATA.adrs.typeA.label}</div>
                <span className="badge badge-teal" style={{ marginBottom: 6 }}>{CH71_DATA.adrs.typeA.profile}</span>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.adrs.typeA.mechanism}</p>
              </div>
              <div className="callout callout-danger">
                <div className="callout-title">{CH71_DATA.adrs.typeB.label}</div>
                <span className="badge badge-danger" style={{ marginBottom: 6 }}>{CH71_DATA.adrs.typeB.profile}</span>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.adrs.typeB.mechanism}</p>
              </div>
            </div>
            <ul className="bullet-list">
              {CH71_DATA.adrs.overview.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <a
                href={CH71_DATA.adrs.surveillance[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm"
              >
                <span>FDA MedWatch Reporting</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <span className="badge">UK Committee on Safety of Medicines</span>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Scope of the Adverse Drug Reaction Problem</h2>
            <div className="grid-2">
              <div className="card-alt stack-sm">
                <strong>Hospital Epidemiology</strong>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.adrs.epidemiology.ukAdmissions}</p>
                <p style={{ margin: 0, fontSize: 14 }}>{CH71_DATA.adrs.epidemiology.usDeaths}</p>
              </div>
              <div className="card-alt stack-sm">
                <strong>Top Culprit Drug Classes &amp; Fatal OTC/Herbals</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {CH71_DATA.adrs.epidemiology.topCulprits.map((c) => (
                    <span key={c} className="badge">{c}</span>
                  ))}
                </div>
                <ul className="bullet-list" style={{ marginTop: 4 }}>
                  {CH71_DATA.adrs.epidemiology.herbalOtcFatalities.map((h) => (
                    <li key={h} style={{ fontSize: 13.5 }}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="card stack-md">
            <h2>Toxicity Unrelated to Primary Pharmacologic Activity</h2>
            <div className="callout callout-warn">
              <div className="callout-title">Acetaminophen &amp; Reactive Metabolite Covalent Binding</div>
              <div style={{ fontSize: 14 }}>{CH71_DATA.adrs.acetaminophen}</div>
            </div>
            <h3>Nine Immunologic Drug Reaction Mechanisms</h3>
            <div className="grid-3">
              {CH71_DATA.adrs.immunologicMechanisms.map((im) => (
                <div key={im.name} className="card-alt stack-sm">
                  <strong style={{ fontSize: 14 }}>{im.name}</strong>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>{im.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid-2">
            <div className="card stack-sm">
              <h2>Diagnosis &amp; Treatment of ADRs</h2>
              <ul className="bullet-list">
                {CH71_DATA.adrs.diagnosisAndTreatment.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="card stack-sm">
              <h2>The Drug Development Process</h2>
              {CH71_DATA.drugDevelopment.steps.map((st) => (
                <div key={st.stage} className="card-alt" style={{ padding: '10px 12px' }}>
                  <strong style={{ fontSize: 13.5 }}>{st.stage}</strong>
                  <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2 }}>{st.detail}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card stack-md">
            <h2>Chapter 71 Summary &amp; Fundamental Prescribing Principles</h2>
            <div className="callout">
              <strong>Core Axiom:</strong> {CH71_DATA.summary.mantra}
            </div>
            <ul className="bullet-list">
              {CH71_DATA.summary.principles.map((pr, i) => (
                <li key={i}>{pr}</li>
              ))}
            </ul>
            <details className="accordion">
              <summary className="accordion-trigger">Further Reading (6 Harrison&rsquo;s Citations)</summary>
              <div className="accordion-body">
                <ul className="bullet-list" style={{ marginTop: 10 }}>
                  {CH71_DATA.furtherReading.map((ref) => (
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
          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Harrison&rsquo;s 22e Chapter 71 · {currentMeta.pages}</div>
        </div>
        <button
          type="button"
          className={`btn ${isMastered ? 'btn-primary' : ''}`}
          onClick={() => onToggleMastered(fullKey)}
        >
          {isMastered ? <CheckCircle2 size={17} aria-hidden="true" /> : <Circle size={17} aria-hidden="true" />}
          <span>{isMastered ? 'Module Mastered' : 'Mark Module Mastered'}</span>
        </button>
      </div>
    </div>
  );
};
