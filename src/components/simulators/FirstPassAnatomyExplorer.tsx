import React, { useState } from 'react';
import { getFigureSrc } from '../../data/figures';

const ANATOMY_STAGES = [
  {
    id: 'lumen',
    step: '1. Intestinal Lumen',
    summary:
      'Orally administered drug must release from its dosage form, resist local destruction, and dissolve to cross the enterocyte membrane via passive diffusion or uptake transporters.',
  },
  {
    id: 'enterocyte-pgp',
    step: '2. Apical P-Glycoprotein (ABCB1)',
    summary:
      'Expressed on the apical membrane of enterocytes, P-glycoprotein pumps absorbed drug back into the intestinal lumen, lowering systemic bioavailability.',
  },
  {
    id: 'enterocyte-metab',
    step: '3. Enterocyte Metabolism',
    summary:
      'Intestinal epithelium contains CYP3A and other enzymes that metabolize parent drug into metabolites before it ever enters portal blood.',
  },
  {
    id: 'portal',
    step: '4. Portal Venous System',
    summary:
      'Drug escaping enterocyte extraction enters the portal vein—where low-dose aspirin selectively acetylates platelet cyclooxygenase prior to liver inactivation.',
  },
  {
    id: 'hepatocyte',
    step: '5. Hepatocyte Metabolism',
    summary:
      'Phase I (CYP oxidation) and Phase II (glucuronyl-, acetyl-, sulfo-, methyltransferases) convert lipophilic drug into polar metabolites. Cirrhosis & portacaval shunts bypass this step.',
  },
  {
    id: 'bile-pgp',
    step: '6. Biliary Canaliculus (P-gp)',
    summary:
      'Canalicular P-glycoprotein and other transporters actively excrete drug and metabolites into bile prior to systemic delivery.',
  },
  {
    id: 'systemic',
    step: '7. Systemic Circulation',
    summary:
      'Only the surviving fraction reaches the systemic circulation (bioavailability F < 100%). IV, sublingual, and transdermal routes bypass presystemic extraction.',
  },
];

const DRUG_SCENARIOS = [
  {
    id: 'nitroglycerin',
    label: 'Nitroglycerin',
    badge: 'Near-100% Extraction',
    detail:
      'Undergoes near-complete presystemic metabolism and cannot be given orally; administered sublingually, transdermally, or intravascularly to bypass first-pass extraction.',
  },
  {
    id: 'verapamil',
    label: 'Verapamil',
    badge: 'IV 1–5 mg vs PO 40–120 mg',
    detail:
      'Extensive presystemic extraction requires much larger oral doses (40–120 mg single dose) compared to intravenous dosing (1–5 mg).',
  },
  {
    id: 'aspirin',
    label: 'Low-Dose Aspirin',
    badge: 'Therapeutic Advantage',
    detail:
      'Exposes platelets in the portal vein to aspirin cyclooxygenase inhibition while hepatic first-pass deacylation spares the systemic circulation.',
  },
  {
    id: 'cirrhosis',
    label: 'Cirrhosis (Morphine / Midazolam)',
    badge: '~2× Oral Bioavailability',
    detail:
      'Disrupted hepatocytes and portacaval shunts halve presystemic clearance, nearly doubling oral bioavailability of morphine, meperidine, midazolam, and nifedipine.',
  },
];

export const FirstPassAnatomyExplorer: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('lumen');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('nitroglycerin');

  const stage = ANATOMY_STAGES.find((s) => s.id === activeStageId) ?? ANATOMY_STAGES[0];
  const scenario = DRUG_SCENARIOS.find((s) => s.id === activeScenarioId) ?? DRUG_SCENARIOS[0];

  return (
    <section className="sim-shell" aria-label="First-Pass Anatomy Explorer">
      <div className="sim-header">
        <div>
          <span className="badge badge-teal">Interactive Lab 3 · Fig. 71-3</span>
          <h3 style={{ marginTop: 6 }}>Presystemic Extraction &amp; First-Pass Explorer</h3>
        </div>
      </div>

      <div className="sim-grid">
        <div className="figure-frame">
          <img
            src={getFigureSrc('fig-71-3', '2x')}
            alt="Figure 71-3 Mechanism of presystemic elimination"
            className="figure-img"
            style={{ maxHeight: 360 }}
          />
        </div>

        <div className="stack-md">
          <div className="sim-controls">
            <div style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              Trace the Oral Drug Pathway (Click Stage)
            </div>
            <div className="hotspot-list">
              {ANATOMY_STAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hotspot-btn ${activeStageId === item.id ? 'active' : ''}`}
                  onClick={() => setActiveStageId(item.id)}
                >
                  {item.step}
                </button>
              ))}
            </div>
            <div className="callout" style={{ padding: '10px 12px' }}>
              <div className="callout-title">{stage.step}</div>
              <div style={{ fontSize: 13 }}>{stage.summary}</div>
            </div>
          </div>

          <div className="sim-controls">
            <div style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              Harrison&rsquo;s Clinical Scenarios
            </div>
            <div className="hotspot-list">
              {DRUG_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`pill-btn btn-sm ${activeScenarioId === sc.id ? 'active' : ''}`}
                  onClick={() => setActiveScenarioId(sc.id)}
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <div className="callout callout-warn" style={{ padding: '10px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                <strong>{scenario.label}</strong>
                <span className="badge badge-warn">{scenario.badge}</span>
              </div>
              <div style={{ fontSize: 13 }}>{scenario.detail}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
