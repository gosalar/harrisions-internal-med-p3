import React, { useMemo, useState } from 'react';

type ModelMode = 'one-comp' | 'two-comp';
type ScaleMode = 'linear' | 'log';

export const SingleDosePkSim: React.FC = () => {
  const [modelMode, setModelMode] = useState<ModelMode>('one-comp');
  const [scaleMode, setScaleMode] = useState<ScaleMode>('linear');
  const [bioavail, setBioavail] = useState<number>(0.72);
  const [ka, setKa] = useState<number>(0.65);
  const [halfLife, setHalfLife] = useState<number>(4.0);

  const ke = Math.LN2 / halfLife;

  const { ivPath, oralPath, twoCompPath, aucRatio, oralExceedsIvAt } = useMemo(() => {
    const W = 520;
    const H = 250;
    const padL = 48;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxT = 24;
    const c0 = 100;

    const toY = (c: number) => {
      if (scaleMode === 'linear') {
        return padT + innerH - (Math.min(105, Math.max(0, c)) / 105) * innerH;
      }
      const clamped = Math.max(0.5, c);
      const logVal = (Math.log10(clamped) - Math.log10(0.5)) / (Math.log10(105) - Math.log10(0.5));
      return padT + innerH - Math.max(0, Math.min(1, logVal)) * innerH;
    };

    const ivPts: string[] = [];
    const oralPts: string[] = [];
    const twoPts: string[] = [];
    let oralHigherTime: number | null = null;
    const kEff = Math.abs(ka - ke) < 0.02 ? ke + 0.02 : ka;

    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * maxT;
      const x = padL + (t / maxT) * innerW;
      const cIv = c0 * Math.exp(-ke * t);
      const cOral =
        ((bioavail * c0 * kEff) / (kEff - ke)) * (Math.exp(-ke * t) - Math.exp(-kEff * t));
      const cTwo = 68 * Math.exp(-0.95 * t) + 32 * Math.exp(-ke * t);

      if (oralHigherTime === null && t > 1 && cOral > cIv) {
        oralHigherTime = t;
      }

      ivPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${toY(cIv).toFixed(1)}`);
      oralPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${toY(Math.max(0, cOral)).toFixed(1)}`);
      twoPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${toY(cTwo).toFixed(1)}`);
    }

    return {
      ivPath: ivPts.join(' '),
      oralPath: oralPts.join(' '),
      twoCompPath: twoPts.join(' '),
      aucRatio: Math.round(bioavail * 100),
      oralExceedsIvAt: oralHigherTime,
    };
  }, [bioavail, ka, ke, scaleMode]);

  return (
    <section className="sim-shell" aria-label="Single-Dose Pharmacokinetics Simulator">
      <div className="sim-header">
        <div>
          <span className="badge badge-teal">Interactive Lab 2 · Fig. 71-2</span>
          <h3 style={{ marginTop: 6 }}>Single-Dose Plasma Curve &amp; Compartmental Simulator</h3>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-btn btn-sm ${modelMode === 'one-comp' ? 'active' : ''}`}
            onClick={() => setModelMode('one-comp')}
          >
            1-Compartment (IV vs Oral)
          </button>
          <button
            type="button"
            className={`pill-btn btn-sm ${modelMode === 'two-comp' ? 'active' : ''}`}
            onClick={() => setModelMode('two-comp')}
          >
            2-Compartment (Distribution)
          </button>
          <button
            type="button"
            className={`pill-btn btn-sm ${scaleMode === 'log' ? 'active' : ''}`}
            onClick={() => setScaleMode((s) => (s === 'linear' ? 'log' : 'linear'))}
          >
            Axis: {scaleMode === 'linear' ? 'Linear' : 'Log-Linear'}
          </button>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-canvas-wrap">
          <svg viewBox="0 0 520 250" className="sim-svg" role="img" aria-label="Single dose plasma concentration versus time">
            <line x1="48" y1="18" x2="48" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />
            <line x1="48" y1="216" x2="504" y2="216" stroke="var(--hairline-strong)" strokeWidth="1.5" />

            {[0, 6, 12, 18, 24].map((hr) => {
              const x = 48 + (hr / 24) * (504 - 48);
              return (
                <g key={hr}>
                  <line x1={x.toFixed(1)} y1="18" x2={x.toFixed(1)} y2="216" stroke="var(--hairline)" strokeDasharray="3 3" />
                  <text x={x.toFixed(1)} y="230" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">
                    {hr}h
                  </text>
                </g>
              );
            })}

            {modelMode === 'one-comp' ? (
              <>
                <path d={ivPath} fill="none" stroke="var(--ch71-accent)" strokeWidth="3" />
                <path d={oralPath} fill="none" stroke="var(--em-color)" strokeWidth="3" />
              </>
            ) : (
              <path d={twoCompPath} fill="none" stroke="var(--ch71-accent)" strokeWidth="3" />
            )}

            <text x="276" y="246" textAnchor="middle" fontSize="11" fill="var(--ink-muted)">
              Time (hours)
            </text>
            <text
              x="14"
              y="118"
              textAnchor="middle"
              fontSize="11"
              fill="var(--ink-muted)"
              transform="rotate(-90 14 118)"
            >
              {scaleMode === 'linear' ? 'Plasma Conc.' : 'Log Concentration'}
            </text>

            <rect x="336" y="22" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--hairline)" />
            <line x1="346" y1="36" x2="368" y2="36" stroke="var(--ch71-accent)" strokeWidth="3" />
            <text x="374" y="40" fontSize="11" fill="var(--ink)">
              {modelMode === 'one-comp' ? 'IV Bolus' : '2-Comp IV'}
            </text>
            {modelMode === 'one-comp' ? (
              <>
                <line x1="346" y1="54" x2="368" y2="54" stroke="var(--em-color)" strokeWidth="3" />
                <text x="374" y="58" fontSize="11" fill="var(--ink)">Oral / Sustained</text>
              </>
            ) : (
              <text x="346" y="58" fontSize="10.5" fill="var(--ink-muted)">Rapid α drop = distribution</text>
            )}
          </svg>
        </div>

        <div className="sim-controls">
          <div className="slider-row">
            <label className="slider-label" htmlFor="pk-f">
              <span>Oral Bioavailability (F)</span>
              <span className="slider-val tabular-nums">{Math.round(bioavail * 100)}%</span>
            </label>
            <input
              id="pk-f"
              type="range"
              min={0.2}
              max={1.0}
              step={0.05}
              value={bioavail}
              onChange={(e) => setBioavail(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label className="slider-label" htmlFor="pk-ka">
              <span>Absorption Rate (kₐ) — slow vs rapid</span>
              <span className="slider-val tabular-nums">{ka.toFixed(2)} /h</span>
            </label>
            <input
              id="pk-ka"
              type="range"
              min={0.18}
              max={1.5}
              step={0.05}
              value={ka}
              onChange={(e) => setKa(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label className="slider-label" htmlFor="pk-t12">
              <span>Elimination Half-Life (t½)</span>
              <span className="slider-val tabular-nums">{halfLife.toFixed(1)} h</span>
            </label>
            <input
              id="pk-t12"
              type="range"
              min={1.5}
              max={12.0}
              step={0.5}
              value={halfLife}
              onChange={(e) => setHalfLife(Number(e.target.value))}
            />
          </div>

          <div className="kpi-strip">
            <div className="kpi-box">
              <div className="kpi-label">AUC Oral / IV</div>
              <div className="kpi-value tabular-nums">{aucRatio}%</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">4–5 × t½</div>
              <div className="kpi-value tabular-nums">
                {(halfLife * 4).toFixed(0)}–{(halfLife * 5).toFixed(0)} h
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Oral &gt; IV</div>
              <div className="kpi-value tabular-nums">
                {oralExceedsIvAt ? `>${oralExceedsIvAt.toFixed(1)} h` : 'Never'}
              </div>
            </div>
          </div>

          <div className="callout" style={{ padding: '10px 12px', fontSize: 13 }}>
            {modelMode === 'one-comp' ? (
              <>
                Even with incomplete bioavailability (AUC<sub>oral</sub> &lt; AUC<sub>IV</sub>), oral plasma levels
                can exceed IV levels at later time points. Toggle <strong>Log-Linear</strong> to see parallel
                first-order elimination slopes!
              </>
            ) : (
              <>
                In a 2-compartment model, the initial precipitous fall after IV bolus reflects{' '}
                <strong>distribution</strong> into peripheral tissues—not elimination. After 4–5 distribution
                half-lives, plasma and tissue concentrations decline in parallel.
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
