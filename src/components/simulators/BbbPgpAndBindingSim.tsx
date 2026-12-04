import React, { useMemo, useState } from 'react';

const PGP_PRESETS = [
  { id: 'normal', label: 'Normal P-gp (100%)', pgp: 100 },
  { id: 'verapamil', label: '+ Verapamil / Erythromycin (45%)', pgp: 45 },
  { id: 'quinidine', label: '+ Quinidine / Amiodarone / Ritonavir (15%)', pgp: 15 },
];

const BINDING_PRESETS = [
  { id: 'normal', label: 'Normal (99.0% bound)', bound: 99.0 },
  { id: 'uremia', label: 'Uremia / CKD / Cirrhosis (98.0% bound)', bound: 98.0 },
  { id: 'acute', label: 'Acute Phase: MI / Infection (99.5% bound)', bound: 99.5 },
];

export const BbbPgpAndBindingSim: React.FC = () => {
  const [pgpActivity, setPgpActivity] = useState<number>(100);
  const [boundPct, setBoundPct] = useState<number>(99.0);

  const { plasmaPath, brainPath, peakBrain, brainShadeOpacity } = useMemo(() => {
    const W = 500;
    const H = 220;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxT = 600;
    const maxC = 5;

    const pPts: string[] = [];
    const bPts: string[] = [];
    const penFactor = 0.14 + ((100 - pgpActivity) / 100) * 0.64;
    let maxBrain = 0;

    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * maxT;
      const x = padL + (t / maxT) * innerW;
      const cPlasma = t === 0 ? 0 : 4.9 * (1 - Math.exp(-t / 12)) * Math.exp(-t / 620);
      const cBrain = cPlasma * penFactor * (1 - Math.exp(-t / 45)) * Math.exp(-t / 240);
      if (cBrain > maxBrain) maxBrain = cBrain;

      const yP = padT + innerH - (cPlasma / maxC) * innerH;
      const yB = padT + innerH - (cBrain / maxC) * innerH;
      pPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yP.toFixed(1)}`);
      bPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yB.toFixed(1)}`);
    }

    return {
      plasmaPath: pPts.join(' '),
      brainPath: bPts.join(' '),
      peakBrain: maxBrain,
      brainShadeOpacity: Math.min(0.92, 0.2 + ((100 - pgpActivity) / 100) * 0.72),
    };
  }, [pgpActivity]);

  const freePct = +(100 - boundPct).toFixed(2);
  const freeMultiplier = freePct / 1.0;

  return (
    <section className="sim-shell" aria-label="Blood-Brain Barrier P-gp and Protein Binding Simulator">
      <div className="sim-header">
        <div>
          <span className="badge badge-teal">Interactive Lab 5 · Fig. 71-5 &amp; Protein Binding</span>
          <h3 style={{ marginTop: 6 }}>BBB P-Glycoprotein Efflux &amp; Unbound Fraction Calculator</h3>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-canvas-wrap">
          <svg viewBox="0 0 500 220" className="sim-svg" role="img" aria-label="Plasma versus brain concentration with P-glycoprotein">
            <line x1="44" y1="18" x2="44" y2="186" stroke="var(--hairline-strong)" strokeWidth="1.5" />
            <line x1="44" y1="186" x2="484" y2="186" stroke="var(--hairline-strong)" strokeWidth="1.5" />

            {[0, 120, 240, 360, 480, 600].map((t) => {
              const x = 44 + (t / 600) * (484 - 44);
              return (
                <text key={t} x={x.toFixed(1)} y="202" textAnchor="middle" fontSize="10.5" fill="var(--ink-muted)">
                  {t}
                </text>
              );
            })}

            <path d={plasmaPath} fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d={brainPath} fill="none" stroke="var(--ok-color)" strokeWidth="3" />

            {/* Stylized brain penetration indicator */}
            <g transform="translate(385, 34)">
              <rect x="0" y="0" width="90" height="58" rx="10" fill="var(--surface)" stroke="var(--hairline)" />
              <ellipse
                cx="45"
                cy="25"
                rx="26"
                ry="15"
                fill="var(--ok-color)"
                fillOpacity={brainShadeOpacity.toFixed(2)}
                stroke="var(--ok-color)"
                strokeWidth="1.5"
              />
              <text x="45" y="51" textAnchor="middle" fontSize="10" fill="var(--ink)">
                Brain Peak {peakBrain.toFixed(2)}
              </text>
            </g>

            <text x="264" y="216" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">
              Time (min) — Plasma stays unchanged while brain concentration surges
            </text>
          </svg>
        </div>

        <div className="stack-md">
          <div className="sim-controls">
            <div className="slider-row">
              <label className="slider-label" htmlFor="pgp-slider">
                <span>Cerebral Capillary P-gp Activity</span>
                <span className="slider-val tabular-nums">{pgpActivity}%</span>
              </label>
              <input
                id="pgp-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={pgpActivity}
                onChange={(e) => setPgpActivity(Number(e.target.value))}
              />
            </div>
            <div className="hotspot-list">
              {PGP_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`pill-btn btn-sm ${pgpActivity === p.pgp ? 'active' : ''}`}
                  onClick={() => setPgpActivity(p.pgp)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
              Plasma therapeutic drug monitoring cannot detect brain accumulation when P-gp efflux is inhibited!
            </div>
          </div>

          <div className="sim-controls">
            <div className="slider-row">
              <label className="slider-label" htmlFor="bind-slider">
                <span>Plasma Protein Binding (e.g., Phenytoin)</span>
                <span className="slider-val tabular-nums">{boundPct.toFixed(1)}% bound</span>
              </label>
              <input
                id="bind-slider"
                type="range"
                min={95}
                max={99.5}
                step={0.5}
                value={boundPct}
                onChange={(e) => setBoundPct(Number(e.target.value))}
              />
            </div>
            <div className="hotspot-list">
              {BINDING_PRESETS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`pill-btn btn-sm ${Math.abs(boundPct - b.bound) < 0.05 ? 'active' : ''}`}
                  onClick={() => setBoundPct(b.bound)}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="kpi-strip">
              <div className="kpi-box">
                <div className="kpi-label">Free Fraction</div>
                <div className="kpi-value tabular-nums">{freePct.toFixed(1)}%</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">vs 99% Baseline</div>
                <div className="kpi-value tabular-nums">{freeMultiplier.toFixed(1)}×</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">Action Guide</div>
                <div className="kpi-value" style={{ fontSize: 13 }}>
                  Measure Free
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
