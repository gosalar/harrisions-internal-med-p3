import React, { useMemo, useState } from 'react';

const logistic = (x: number, ec50: number, slope: number) =>
  100 / (1 + Math.exp(-slope * (x - ec50)));

export const TherapeuticIndexSim: React.FC = () => {
  const [separation, setSeparation] = useState<number>(36); // Wide vs Narrow
  const [adverseSlope, setAdverseSlope] = useState<number>(0.24);
  const [selectedDose, setSelectedDose] = useState<number>(48);

  const desiredEc50 = 32;
  const adverseEc50 = desiredEc50 + separation;

  const { desiredPath, adversePath, desiredAtDose, adverseAtDose, windowWidth } = useMemo(() => {
    const W = 520;
    const H = 250;
    const padL = 46;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const ptsDesired: string[] = [];
    const ptsAdverse: string[] = [];
    for (let i = 0; i <= 100; i += 2) {
      const x = padL + (i / 100) * innerW;
      const pDes = logistic(i, desiredEc50, 0.22);
      const pAdv = logistic(i, adverseEc50, adverseSlope);
      const yDes = padT + innerH - (pDes / 100) * innerH;
      const yAdv = padT + innerH - (pAdv / 100) * innerH;
      ptsDesired.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yDes.toFixed(1)}`);
      ptsAdverse.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yAdv.toFixed(1)}`);
    }

    const dAt = logistic(selectedDose, desiredEc50, 0.22);
    const aAt = logistic(selectedDose, adverseEc50, adverseSlope);
    return {
      desiredPath: ptsDesired.join(' '),
      adversePath: ptsAdverse.join(' '),
      desiredAtDose: dAt,
      adverseAtDose: aAt,
      windowWidth: adverseEc50 / desiredEc50,
    };
  }, [adverseEc50, adverseSlope, selectedDose]);

  const doseX = 46 + (selectedDose / 100) * (520 - 46 - 16);
  const isNarrow = separation <= 18;
  const isSteep = adverseSlope >= 0.34;

  return (
    <section className="sim-shell" aria-label="Therapeutic Ratio Simulator">
      <div className="sim-header">
        <div>
          <span className="badge badge-teal">Interactive Lab 1 · Fig. 71-1</span>
          <h3 style={{ marginTop: 6 }}>Therapeutic Ratio &amp; Safety Window Simulator</h3>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-btn btn-sm ${separation >= 32 && adverseSlope <= 0.16 ? 'active' : ''}`}
            onClick={() => {
              setSeparation(38);
              setAdverseSlope(0.13);
              setSelectedDose(46);
            }}
          >
            Wide Ratio
          </button>
          <button
            type="button"
            className={`pill-btn btn-sm ${isNarrow ? 'active' : ''}`}
            onClick={() => {
              setSeparation(14);
              setAdverseSlope(0.38);
              setSelectedDose(44);
            }}
          >
            Narrow &amp; Steep Toxicity
          </button>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-canvas-wrap">
          <svg viewBox="0 0 520 250" className="sim-svg" role="img" aria-label="Dose versus response probability curves">
            <line x1="46" y1="18" x2="46" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />
            <line x1="46" y1="216" x2="504" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />

            {[0, 50, 100].map((tick) => {
              const y = 18 + (1 - tick / 100) * 198;
              return (
                <g key={tick}>
                  <line x1="42" y1={y.toFixed(1)} x2="504" y2={y.toFixed(1)} stroke="var(--hairline)" strokeDasharray="3 3" />
                  <text x="38" y={(y + 4).toFixed(1)} textAnchor="end" fontSize="11" fill="var(--ink-muted)">
                    {tick}
                  </text>
                </g>
              );
            })}

            <line
              x1={doseX.toFixed(1)}
              y1="18"
              x2={doseX.toFixed(1)}
              y2="216"
              stroke="var(--ink)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            <path d={desiredPath} fill="none" stroke="var(--ch71-accent)" strokeWidth="3" />
            <path d={adversePath} fill="none" stroke="var(--ch71-danger)" strokeWidth="3" />

            <circle
              cx={doseX.toFixed(1)}
              cy={(18 + (1 - desiredAtDose / 100) * 198).toFixed(1)}
              r="5"
              fill="var(--ch71-accent)"
            />
            <circle
              cx={doseX.toFixed(1)}
              cy={(18 + (1 - adverseAtDose / 100) * 198).toFixed(1)}
              r="5"
              fill="var(--ch71-danger)"
            />

            <text x="275" y="242" textAnchor="middle" fontSize="11.5" fill="var(--ink-muted)">
              Dose or Plasma Concentration →
            </text>
            <text
              x="14"
              y="118"
              textAnchor="middle"
              fontSize="11"
              fill="var(--ink-muted)"
              transform="rotate(-90 14 118)"
            >
              Probability (%)
            </text>

            <rect x="330" y="22" width="166" height="44" rx="6" fill="var(--surface)" stroke="var(--hairline)" />
            <line x1="340" y1="36" x2="362" y2="36" stroke="var(--ch71-accent)" strokeWidth="3" />
            <text x="368" y="40" fontSize="11" fill="var(--ink)">Desired effect</text>
            <line x1="340" y1="54" x2="362" y2="54" stroke="var(--ch71-danger)" strokeWidth="3" />
            <text x="368" y="58" fontSize="11" fill="var(--ink)">Adverse effect</text>
          </svg>
        </div>

        <div className="sim-controls">
          <div className="slider-row">
            <label className="slider-label" htmlFor="ti-sep">
              <span>Curve Separation (TD₅₀ − ED₅₀)</span>
              <span className="slider-val tabular-nums">{separation} units</span>
            </label>
            <input
              id="ti-sep"
              type="range"
              min={8}
              max={46}
              value={separation}
              onChange={(e) => setSeparation(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label className="slider-label" htmlFor="ti-slope">
              <span>Adverse Curve Steepness</span>
              <span className="slider-val tabular-nums">{adverseSlope.toFixed(2)}</span>
            </label>
            <input
              id="ti-slope"
              type="range"
              min={0.08}
              max={0.48}
              step={0.02}
              value={adverseSlope}
              onChange={(e) => setAdverseSlope(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label className="slider-label" htmlFor="ti-dose">
              <span>Selected Dose / Concentration</span>
              <span className="slider-val tabular-nums">{selectedDose} units</span>
            </label>
            <input
              id="ti-dose"
              type="range"
              min={10}
              max={95}
              value={selectedDose}
              onChange={(e) => setSelectedDose(Number(e.target.value))}
            />
          </div>

          <div className="kpi-strip">
            <div className="kpi-box">
              <div className="kpi-label">Desired</div>
              <div className="kpi-value tabular-nums" style={{ color: 'var(--ch71-accent)' }}>
                {desiredAtDose.toFixed(1)}%
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Adverse</div>
              <div className="kpi-value tabular-nums" style={{ color: 'var(--ch71-danger)' }}>
                {adverseAtDose.toFixed(1)}%
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">TD₅₀ / ED₅₀</div>
              <div className="kpi-value tabular-nums">{windowWidth.toFixed(2)}×</div>
            </div>
          </div>

          <div className={`callout ${isNarrow || isSteep ? 'callout-danger' : ''}`} style={{ padding: '10px 12px' }}>
            <div style={{ fontSize: 13 }}>
              {isNarrow || isSteep
                ? 'Hazard: Overlapping curves or a steep adverse curve means small dose increments sharply raise toxicity. Plasma concentration monitoring helps keep levels above efficacy and below toxicity.'
                : 'Wide margin between desired and adverse effects. Remember Harrison’s caveat: some patients never respond at any dose, and some ADRs are dose-independent.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
