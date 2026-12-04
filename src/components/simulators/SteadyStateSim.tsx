import React, { useMemo, useState } from 'react';

type OrderMode = 'first-order' | 'zero-order';
type MidAction = 'continue' | 'double' | 'halve' | 'stop';
type TdmFocus = 'none' | 'peak' | 'trough';

export const SteadyStateSim: React.FC = () => {
  const [orderMode, setOrderMode] = useState<OrderMode>('first-order');
  const [doseFactor, setDoseFactor] = useState<number>(1);
  const [loadingMult, setLoadingMult] = useState<number>(1);
  const [midAction, setMidAction] = useState<MidAction>('continue');
  const [tdmFocus, setTdmFocus] = useState<TdmFocus>('none');

  // Simulation: tau = 0.5 * t1/2 (exactly like Fig 71-4 -> 10 doses = 5 t1/2)
  const { mainPath, refPath, steadyCss, peakVal, troughVal, zeroOrderSpike } = useMemo(() => {
    const W = 520;
    const H = 250;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const totalDoses = 24; // 12 half-lives; change at dose 12 (6 t1/2)
    const stepsPerDose = 12;
    const ke = Math.LN2 / 2; // t1/2 = 2 intervals -> interval = 0.5 t1/2

    const simulate = (dInit: number, loadM: number, action: MidAction, zeroOrd: boolean) => {
      const vals: { t: number; c: number }[] = [];
      let c = 0;
      const vmax = 1.65;
      for (let d = 0; d < totalDoses; d++) {
        let dose = d === 0 ? dInit * loadM : dInit;
        if (d >= 12) {
          if (action === 'double') dose = dInit * 2;
          else if (action === 'halve') dose = dInit * 0.5;
          else if (action === 'stop') dose = 0;
        }
        c += dose;
        for (let s = 0; s < stepsPerDose; s++) {
          const t = d + s / stepsPerDose;
          vals.push({ t, c });
          const dt = 1 / stepsPerDose;
          if (zeroOrd) {
            c = Math.max(0, c - vmax * dt);
          } else {
            c = c * Math.exp(-ke * dt);
          }
        }
      }
      return vals;
    };

    const series = simulate(doseFactor, loadingMult, midAction, orderMode === 'zero-order');
    const baseline = simulate(1, 1, 'continue', false);

    const maxScale = orderMode === 'zero-order' && doseFactor >= 1.5 ? 12 : 8.5;
    const toPath = (arr: { t: number; c: number }[]) =>
      arr
        .map((p, idx) => {
          const x = padL + (p.t / totalDoses) * innerW;
          const y = padT + innerH - (Math.min(maxScale, p.c) / maxScale) * innerH;
          return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        })
        .join(' ');

    const preChangeSlice = series.slice(10 * stepsPerDose, 12 * stepsPerDose);
    const peak = Math.max(...preChangeSlice.map((v) => v.c));
    const trough = Math.min(...preChangeSlice.map((v) => v.c));
    const finalSlice = series.slice(22 * stepsPerDose);
    const finalMean = finalSlice.reduce((acc, v) => acc + v.c, 0) / finalSlice.length;

    return {
      mainPath: toPath(series),
      refPath: toPath(baseline),
      steadyCss: finalMean,
      peakVal: peak,
      troughVal: trough,
      zeroOrderSpike: orderMode === 'zero-order' && doseFactor > 1.2,
    };
  }, [doseFactor, loadingMult, midAction, orderMode]);

  const changeX = 44 + (12 / 24) * (520 - 44 - 16);

  return (
    <section className="sim-shell" aria-label="Steady State Accumulation Simulator">
      <div className="sim-header">
        <div>
          <span className="badge badge-teal">Interactive Lab 4 · Fig. 71-4</span>
          <h3 style={{ marginTop: 6 }}>Steady-State Accumulation, Loading Dose &amp; Zero-Order Kinetics</h3>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-btn btn-sm ${orderMode === 'first-order' ? 'active' : ''}`}
            onClick={() => setOrderMode('first-order')}
          >
            First-Order (Linear)
          </button>
          <button
            type="button"
            className={`pill-btn btn-sm ${orderMode === 'zero-order' ? 'active' : ''}`}
            onClick={() => setOrderMode('zero-order')}
          >
            Zero-Order (Aspirin / Fluoxetine)
          </button>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-canvas-wrap">
          <svg viewBox="0 0 520 250" className="sim-svg" role="img" aria-label="Steady state accumulation curves">
            <line x1="44" y1="18" x2="44" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />
            <line x1="44" y1="216" x2="504" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />

            {[0, 5, 10].map((hl) => {
              const x = 44 + ((hl * 2) / 24) * (504 - 44);
              return (
                <g key={hl}>
                  <line x1={x.toFixed(1)} y1="18" x2={x.toFixed(1)} y2="216" stroke="var(--hairline)" strokeDasharray="3 3" />
                  <text x={x.toFixed(1)} y="230" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">
                    {hl} t½
                  </text>
                </g>
              );
            })}

            <line
              x1={changeX.toFixed(1)}
              y1="18"
              x2={changeX.toFixed(1)}
              y2="216"
              stroke="var(--ink-subtle)"
              strokeDasharray="4 4"
            />
            <text x={(changeX + 4).toFixed(1)} y="30" fontSize="10.5" fill="var(--ink-muted)">
              Dose change (dose 12)
            </text>

            <path d={refPath} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
            <path d={mainPath} fill="none" stroke="var(--ch71-accent)" strokeWidth="2.6" />

            {tdmFocus === 'peak' && (
              <circle cx={(44 + (9.08 / 24) * 460).toFixed(1)} cy="60" r="6" fill="var(--ch71-danger)" />
            )}
            {tdmFocus === 'trough' && (
              <circle cx={(44 + (9.95 / 24) * 460).toFixed(1)} cy="138" r="6" fill="var(--em-color)" />
            )}

            <text x="274" y="246" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">
              Time (Dosing interval = 0.5 × t½; steady state at ~5 t½ / 10 doses)
            </text>
            <text
              x="14"
              y="118"
              textAnchor="middle"
              fontSize="11"
              fill="var(--ink-muted)"
              transform="rotate(-90 14 118)"
            >
              Plasma Conc.
            </text>
          </svg>
        </div>

        <div className="sim-controls">
          <div className="slider-row">
            <label className="slider-label" htmlFor="ss-dose">
              <span>Maintenance Dose (D)</span>
              <span className="slider-val tabular-nums">{doseFactor.toFixed(1)} × D</span>
            </label>
            <input
              id="ss-dose"
              type="range"
              min={0.5}
              max={2.0}
              step={0.25}
              value={doseFactor}
              onChange={(e) => setDoseFactor(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label className="slider-label" htmlFor="ss-load">
              <span>Initial Loading Dose Multiplier</span>
              <span className="slider-val tabular-nums">{loadingMult.toFixed(1)} × D</span>
            </label>
            <input
              id="ss-load"
              type="range"
              min={1}
              max={4}
              step={0.5}
              value={loadingMult}
              onChange={(e) => setLoadingMult(Number(e.target.value))}
            />
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>Change at 6 t½ (Steady State)</div>
            <div className="hotspot-list">
              {(
                [
                  { id: 'continue', label: 'Continue D' },
                  { id: 'double', label: '2·D' },
                  { id: 'halve', label: '0.5·D' },
                  { id: 'stop', label: 'Discontinue' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`pill-btn btn-sm ${midAction === opt.id ? 'active' : ''}`}
                  onClick={() => setMidAction(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>TDM Sampling Timing</div>
            <div className="hotspot-list">
              <button
                type="button"
                className={`pill-btn btn-sm ${tdmFocus === 'peak' ? 'active' : ''}`}
                onClick={() => setTdmFocus((t) => (t === 'peak' ? 'none' : 'peak'))}
              >
                Peak (Sotalol QT)
              </button>
              <button
                type="button"
                className={`pill-btn btn-sm ${tdmFocus === 'trough' ? 'active' : ''}`}
                onClick={() => setTdmFocus((t) => (t === 'trough' ? 'none' : 'trough'))}
              >
                Trough (Vancomycin / AEDs)
              </button>
            </div>
          </div>

          <div className="kpi-strip">
            <div className="kpi-box">
              <div className="kpi-label">Peak / Trough</div>
              <div className="kpi-value tabular-nums">
                {peakVal.toFixed(1)} / {troughVal.toFixed(1)}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Final Mean</div>
              <div className="kpi-value tabular-nums">{steadyCss.toFixed(1)}</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Time to New SS</div>
              <div className="kpi-value tabular-nums">~5 t½</div>
            </div>
          </div>

          <div className={`callout ${zeroOrderSpike ? 'callout-danger' : ''}`} style={{ padding: '10px 12px', fontSize: 13 }}>
            {zeroOrderSpike
              ? 'Zero-Order Saturation: Because a fixed amount is eliminated per unit time (e.g., aspirin, fluoxetine), small dose increases produce disproportionate plasma accumulation!'
              : tdmFocus === 'peak'
              ? 'Sotalol / dofetilide: obtain ECG at anticipated peak plasma concentration (1–2 h postdose at steady state) to catch maximal QT prolongation.'
              : tdmFocus === 'trough'
              ? 'Vancomycin / anticonvulsants: sample at trough (predose at steady state) to guard against nephrotoxicity or subtherapeutic breakthrough.'
              : 'Notice how a loading dose achieves therapeutic levels immediately without altering the eventual steady state, and any change takes ~5 elimination half-lives to re-equilibrate.'}
          </div>
        </div>
      </div>
    </section>
  );
};
