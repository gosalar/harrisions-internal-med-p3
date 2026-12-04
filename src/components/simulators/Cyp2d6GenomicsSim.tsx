import React, { useMemo, useState } from 'react';

type Phenotype = 'PM' | 'EM' | 'UM';
type DrugMode = 'active' | 'prodrug-codeine' | 'prodrug-tamoxifen';

const PHENOTYPE_META: Record<
  Phenotype,
  { label: string; alleles: string; clearanceFactor: number; color: string; desc: string }
> = {
  PM: {
    label: 'Poor Metabolizer (PM)',
    alleles: '2 loss-of-function alleles (5–10% European/African, few Asians)',
    clearanceFactor: 0.25,
    color: 'var(--pm-color)',
    desc: 'Slow elimination, longest t½, highest steady-state parent concentration.',
  },
  EM: {
    label: 'Extensive Metabolizer (EM)',
    alleles: '1–2 functional wild-type alleles (majority baseline)',
    clearanceFactor: 1.0,
    color: 'var(--em-color)',
    desc: 'Standard clearance and steady-state concentration.',
  },
  UM: {
    label: 'Ultrarapid Metabolizer (UM)',
    alleles: 'Gene duplication: 2–12 functional copies (East Africa, Middle East, Oceania)',
    clearanceFactor: 2.8,
    color: 'var(--um-color)',
    desc: 'Highest clearance, abbreviated time to steady state, very low parent drug.',
  },
};

export const Cyp2d6GenomicsSim: React.FC = () => {
  const [genotype, setGenotype] = useState<Phenotype>('EM');
  const [inhibitorOn, setInhibitorOn] = useState<boolean>(false);
  const [drugMode, setDrugMode] = useState<DrugMode>('active');

  const effectivePhenotype: Phenotype = inhibitorOn && genotype !== 'PM' ? 'PM' : genotype;

  const { bellPaths, singlePaths, chronicPaths } = useMemo(() => {
    const gauss = (x: number, mu: number, sigma: number, amp: number) =>
      amp * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));

    const buildBell = (mu: number, sigma: number, amp: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 100; i += 2) {
        const x = 36 + (i / 100) * 448;
        const y = 114 - gauss(i, mu, sigma, amp);
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const singleCurve = (cl: number) => {
      const pts: string[] = [];
      const k = 0.28 * cl;
      const ka = 2.2;
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * 16;
        const c = ((ka / (ka - k)) * (Math.exp(-k * t) - Math.exp(-ka * t))) * 100;
        const x = 36 + (t / 16) * 195;
        const y = 228 - Math.min(92, c * 0.95);
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const chronicCurve = (cl: number) => {
      const pts: string[] = [];
      const k = 0.19 * cl;
      let c = 0;
      const totalDoses = 10;
      const sub = 8;
      for (let d = 0; d < totalDoses; d++) {
        c += 18;
        for (let s = 0; s < sub; s++) {
          const t = d + s / sub;
          const x = 276 + (t / totalDoses) * 212;
          const y = 228 - Math.min(92, c * 0.92);
          pts.push(`${d === 0 && s === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
          c *= Math.exp(-k * (1 / sub));
        }
      }
      return pts.join(' ');
    };

    return {
      bellPaths: {
        PM: buildBell(20, 6.5, 44),
        EM: buildBell(54, 12, 86),
        UM: buildBell(82, 6.5, 34),
      },
      singlePaths: {
        PM: singleCurve(0.25),
        EM: singleCurve(1.0),
        UM: singleCurve(2.8),
      },
      chronicPaths: {
        PM: chronicCurve(0.25),
        EM: chronicCurve(1.0),
        UM: chronicCurve(2.8),
      },
    };
  }, []);

  const outcomeBanner = useMemo(() => {
    if (drugMode === 'active') {
      if (effectivePhenotype === 'PM') {
        return {
          tone: 'callout-danger',
          title: inhibitorOn && genotype === 'EM' ? 'Phenocopied PM → Excess Toxicity Risk' : 'PM State → Excess Beta-Blockade Risk',
          text: 'Higher steady-state parent concentrations cause greater beta blockade (bronchospasm, bradycardia) with metoprolol, carvedilol, ophthalmic timolol, and propafenone.',
        };
      }
      if (effectivePhenotype === 'UM') {
        return {
          tone: 'callout-warn',
          title: 'UM State → Subtherapeutic Parent Drug',
          text: 'Very low steady-state concentrations; UMs may require very high dosages of nortriptyline and other tricyclic antidepressants for efficacy.',
        };
      }
      return {
        tone: '',
        title: 'EM Baseline → Standard Substrate Clearance',
        text: 'Expected steady-state exposure at standard adult doses when no CYP2D6 inhibitor is co-prescribed.',
      };
    }

    if (drugMode === 'prodrug-codeine') {
      if (effectivePhenotype === 'PM') {
        return {
          tone: 'callout-warn',
          title: inhibitorOn ? 'Phenocopied PM → Analgesic Failure' : 'PM State → Blunted Codeine Analgesia',
          text: 'Codeine cannot be biotransformed to its active metabolite morphine → loss of opioid analgesia (high-risk single-pathway PK).',
        };
      }
      if (effectivePhenotype === 'UM') {
        return {
          tone: 'callout-danger',
          title: 'UM State → Lethal Morphine Toxicity (FDA Black Box)',
          text: 'Exaggerated conversion to morphine caused respiratory depression deaths in children after tonsillectomy; FDA black box warning & forbidden in children <12 years.',
        };
      }
      return {
        tone: '',
        title: 'EM Baseline → Normal Codeine Bioactivation',
        text: 'Predictable biotransformation of codeine to morphine.',
      };
    }

    // prodrug-tamoxifen
    if (effectivePhenotype === 'PM') {
      return {
        tone: 'callout-danger',
        title: inhibitorOn ? 'SSRI Phenocopying (Fluoxetine/Paroxetine) → Reduced Tamoxifen Activation' : 'PM State → Blunted Tamoxifen Activation',
        text: 'SSRIs used for hot flashes (notably fluoxetine and paroxetine) inhibit CYP2D6 and phenocopy PM status, potentially reducing tamoxifen efficacy.',
      };
    }
    return {
      tone: '',
      title: `${effectivePhenotype} → Active Tamoxifen Bioactivation`,
      text: 'Avoid adding strong CYP2D6 inhibitors (fluoxetine, paroxetine) when managing tamoxifen hot flashes.',
    };
  }, [drugMode, effectivePhenotype, genotype, inhibitorOn]);

  return (
    <section className="sim-shell" aria-label="CYP2D6 Pharmacogenomics and Phenocopying Simulator">
      <div className="sim-header">
        <div>
          <span className="badge badge-indigo">Interactive Lab 6 · Fig. 72-1</span>
          <h3 style={{ marginTop: 6 }}>CYP2D6 Population Distribution, Gene-Dose &amp; Phenocopying Lab</h3>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['PM', 'EM', 'UM'] as const).map((p) => (
            <button
              key={p}
              type="button"
              className={`pill-btn btn-sm ${genotype === p ? 'active-ch72' : ''}`}
              onClick={() => setGenotype(p)}
            >
              Genotype: {p}
            </button>
          ))}
          <button
            type="button"
            className={`pill-btn btn-sm ${inhibitorOn ? 'active-ch72' : ''}`}
            onClick={() => setInhibitorOn((v) => !v)}
          >
            {inhibitorOn ? 'CYP2D6 Inhibitor: ON' : '+ Add CYP2D6 Inhibitor'}
          </button>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-canvas-wrap">
          <svg viewBox="0 0 510 245" className="sim-svg" role="img" aria-label="CYP2D6 population distribution and disposition curves">
            {/* Panel A: Population Distribution */}
            <line x1="36" y1="114" x2="488" y2="114" stroke="var(--hairline-strong)" strokeWidth="1.2" />
            <path d={bellPaths.PM} fill="none" stroke="var(--pm-color)" strokeWidth={effectivePhenotype === 'PM' ? 3.5 : 1.6} />
            <path d={bellPaths.EM} fill="none" stroke="var(--em-color)" strokeWidth={effectivePhenotype === 'EM' ? 3.5 : 1.6} />
            <path d={bellPaths.UM} fill="none" stroke="var(--um-color)" strokeWidth={effectivePhenotype === 'UM' ? 3.5 : 1.6} />
            {/* Antimode arrow */}
            <line x1="168" y1="74" x2="168" y2="98" stroke="var(--ink)" strokeWidth="2.5" />
            <polygon points="168,104 163,95 173,95" fill="var(--ink)" />
            <text x="168" y="68" textAnchor="middle" fontSize="10" fill="var(--ink-muted)">Antimode</text>
            <text x="125" y="48" textAnchor="middle" fontSize="10.5" fill="var(--pm-color)">PM</text>
            <text x="278" y="20" textAnchor="middle" fontSize="10.5" fill="var(--em-color)">Extensive (EM)</text>
            <text x="404" y="68" textAnchor="middle" fontSize="10.5" fill="var(--um-color)">UM (2–12 copies)</text>

            {/* Panel B: Single dose & Chronic therapy */}
            <text x="134" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Single Dose</text>
            <line x1="36" y1="138" x2="36" y2="228" stroke="var(--hairline-strong)" />
            <line x1="36" y1="228" x2="232" y2="228" stroke="var(--hairline-strong)" />
            {(['PM', 'EM', 'UM'] as const).map((p) => (
              <path
                key={`s-${p}`}
                d={singlePaths[p]}
                fill="none"
                stroke={PHENOTYPE_META[p].color}
                strokeWidth={effectivePhenotype === p ? 3.4 : 1.4}
                opacity={effectivePhenotype === p ? 1 : 0.45}
              />
            ))}

            <text x="382" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Chronic Therapy</text>
            <line x1="276" y1="138" x2="276" y2="228" stroke="var(--hairline-strong)" />
            <line x1="276" y1="228" x2="488" y2="228" stroke="var(--hairline-strong)" />
            {(['PM', 'EM', 'UM'] as const).map((p) => (
              <path
                key={`c-${p}`}
                d={chronicPaths[p]}
                fill="none"
                stroke={PHENOTYPE_META[p].color}
                strokeWidth={effectivePhenotype === p ? 3.4 : 1.4}
                opacity={effectivePhenotype === p ? 1 : 0.45}
              />
            ))}
          </svg>
        </div>

        <div className="sim-controls">
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>Select Substrate Drug Context</div>
            <div className="hotspot-list">
              <button
                type="button"
                className={`pill-btn btn-sm ${drugMode === 'active' ? 'active-ch72' : ''}`}
                onClick={() => setDrugMode('active')}
              >
                Active Drug (Metoprolol / TCA)
              </button>
              <button
                type="button"
                className={`pill-btn btn-sm ${drugMode === 'prodrug-codeine' ? 'active-ch72' : ''}`}
                onClick={() => setDrugMode('prodrug-codeine')}
              >
                Prodrug: Codeine
              </button>
              <button
                type="button"
                className={`pill-btn btn-sm ${drugMode === 'prodrug-tamoxifen' ? 'active-ch72' : ''}`}
                onClick={() => setDrugMode('prodrug-tamoxifen')}
              >
                Prodrug: Tamoxifen
              </button>
            </div>
          </div>

          <div className="kpi-strip">
            <div className="kpi-box">
              <div className="kpi-label">Genotype</div>
              <div className="kpi-value">{genotype}</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Inhibitor</div>
              <div className="kpi-value">{inhibitorOn ? 'Blocked' : 'None'}</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Phenotype</div>
              <div className="kpi-value" style={{ color: PHENOTYPE_META[effectivePhenotype].color }}>
                {effectivePhenotype}
              </div>
            </div>
          </div>

          <div className="card-alt" style={{ padding: '10px 12px', fontSize: 13 }}>
            <strong>{PHENOTYPE_META[genotype].label}:</strong> {PHENOTYPE_META[genotype].alleles}.
          </div>

          <div className={`callout callout-ch72 ${outcomeBanner.tone}`} style={{ padding: '10px 12px' }}>
            <div className="callout-title">{outcomeBanner.title}</div>
            <div style={{ fontSize: 13 }}>{outcomeBanner.text}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
