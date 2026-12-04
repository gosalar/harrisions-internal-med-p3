import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  INTERACTION_PAIRS,
  PHARMACOGENE_COMPENDIUM,
  TABLE_71_1_META,
  TABLE_71_1_ROWS,
  TABLE_71_2_META,
  TABLE_71_2_ROWS,
} from '../data/tables';

export type TablesTab = 't71-1' | 't71-2' | 'checker' | 'genes';

interface TablesPageProps {
  activeTab: TablesTab;
  initialQuery?: string;
  initialPairId?: string;
  onChangeTab: (tab: TablesTab) => void;
}

export const TablesPage: React.FC<TablesPageProps> = ({
  activeTab,
  initialQuery = '',
  initialPairId = '',
  onChangeTab,
}) => {
  const [t1Query, setT1Query] = useState(initialQuery);
  const [t1Cat, setT1Cat] = useState<'ALL' | 'Enzyme' | 'Transporter'>('ALL');
  const [t2Cat, setT2Cat] = useState<'ALL' | 'PK Decreased' | 'PK Increased' | 'Pharmacodynamic'>('ALL');
  const [t2Query, setT2Query] = useState('');
  const [selectedPairId, setSelectedPairId] = useState(initialPairId || INTERACTION_PAIRS[0].id);
  const [checkerQuery, setCheckerQuery] = useState('');
  const [geneDomain, setGeneDomain] = useState<string>('ALL');
  const [geneQuery, setGeneQuery] = useState('');

  const filteredT1 = useMemo(() => {
    const q = t1Query.trim().toLowerCase();
    return TABLE_71_1_ROWS.filter((r) => {
      if (t1Cat !== 'ALL' && r.category !== t1Cat) return false;
      if (!q) return true;
      return `${r.pathway} ${r.substrates.join(' ')} ${r.inhibitors.join(' ')} ${r.ch72Note ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [t1Cat, t1Query]);

  const filteredT2 = useMemo(() => {
    const q = t2Query.trim().toLowerCase();
    return TABLE_71_2_ROWS.filter((r) => {
      if (t2Cat !== 'ALL' && r.categoryShort !== t2Cat) return false;
      if (!q) return true;
      return `${r.category} ${r.mechanism} ${r.examples.join(' ')}`.toLowerCase().includes(q);
    });
  }, [t2Cat, t2Query]);

  const filteredPairs = useMemo(() => {
    const q = checkerQuery.trim().toLowerCase();
    if (!q) return INTERACTION_PAIRS;
    return INTERACTION_PAIRS.filter((p) =>
      `${p.agentA} ${p.agentB} ${p.pathway} ${p.mechanism} ${p.clinicalConsequence}`.toLowerCase().includes(q),
    );
  }, [checkerQuery]);

  const activePair =
    INTERACTION_PAIRS.find((p) => p.id === selectedPairId) ?? filteredPairs[0] ?? INTERACTION_PAIRS[0];

  const filteredGenes = useMemo(() => {
    const q = geneQuery.trim().toLowerCase();
    return PHARMACOGENE_COMPENDIUM.filter((g) => {
      if (geneDomain !== 'ALL' && g.domain !== geneDomain) return false;
      if (!q) return true;
      return `${g.gene} ${g.product} ${g.variantType} ${g.ancestryNote} ${g.drugsAffected.join(' ')} ${g.clinicalImpact}`
        .toLowerCase()
        .includes(q);
    });
  }, [geneDomain, geneQuery]);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <span className="eyebrow">Reference Matrices &amp; Clinical Tools · Part 3</span>
        <h1>Tables 71-1, 71-2, DDI Checker &amp; Pharmacogene Compendium</h1>
        <p className="lead">
          Complete searchable textbook tables (pp. 485 &amp; 489), interactive 27-pair drug-drug &amp; drug-gene
          checker, and every pharmacogene cited in Chapter 72.
        </p>
      </header>

      <div className="tab-strip" role="tablist" aria-label="Reference tables and tools">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 't71-1'}
          className={`tab-btn ${activeTab === 't71-1' ? 'active' : ''}`}
          onClick={() => onChangeTab('t71-1')}
        >
          Table 71-1 (CYPs &amp; Transporters)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 't71-2'}
          className={`tab-btn ${activeTab === 't71-2' ? 'active' : ''}`}
          onClick={() => onChangeTab('t71-2')}
        >
          Table 71-2 (Drug Interactions)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'checker'}
          className={`tab-btn ${activeTab === 'checker' ? 'active' : ''}`}
          onClick={() => onChangeTab('checker')}
        >
          Interaction Checker (27 Pairs)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'genes'}
          className={`tab-btn ${activeTab === 'genes' ? 'active-ch72' : ''}`}
          onClick={() => onChangeTab('genes')}
        >
          Ch. 72 Genes (30 Loci)
        </button>
      </div>

      {/* TAB 1: TABLE 71-1 */}
      {activeTab === 't71-1' && (
        <div className="stack-md">
          <div className="card stack-sm">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <strong>{TABLE_71_1_META.title}</strong>
              <div className="hotspot-list">
                {(['ALL', 'Enzyme', 'Transporter'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip-btn btn-sm ${t1Cat === cat ? 'active' : ''}`}
                    onClick={() => setT1Cat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Search size={16} aria-hidden="true" />
              <input
                id="t1-search"
                name="t1Search"
                type="search"
                className="input"
                value={t1Query}
                onChange={(e) => setT1Query(e.target.value)}
                placeholder="Filter Table 71-1 by enzyme, transporter, substrate, or inhibitor…"
                aria-label="Filter Table 71-1"
              />
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Enzyme / Transporter</th>
                  <th>Substratesᵃ</th>
                  <th>Inhibitorsᵃ</th>
                  <th>Ch. 72 Pharmacogenomics Link</th>
                </tr>
              </thead>
              <tbody>
                {filteredT1.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <strong>
                          {row.pathway}
                          {row.hasGeneticVariants ? <sup>b</sup> : ''}
                        </strong>
                        <span className="badge">{row.category}</span>
                      </div>
                    </td>
                    <td>
                      <ul>
                        {row.substrates.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </td>
                    <td>
                      {row.inhibitors.length > 0 ? (
                        <ul>
                          {row.inhibitors.map((inh) => (
                            <li key={inh}>{inh}</li>
                          ))}
                        </ul>
                      ) : (
                        <span style={{ color: 'var(--ink-muted)' }}>—</span>
                      )}
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{row.ch72Note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-alt stack-sm" style={{ fontSize: 13 }}>
            {TABLE_71_1_META.footnotes.map((fn) => (
              <div key={fn}>{fn}</div>
            ))}
            <div>
              <strong>Note:</strong> An extensive listing of CYP substrates, inhibitors, and inducers is maintained at{' '}
              <a
                href="https://drug-interactions.medicine.iu.edu/MainTable.aspx"
                target="_blank"
                rel="noreferrer"
              >
                Indiana University Drug Interactions Table ↗
              </a>
              .
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TABLE 71-2 */}
      {activeTab === 't71-2' && (
        <div className="stack-md">
          <div className="card stack-sm">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <strong>{TABLE_71_2_META.title}</strong>
              <div className="hotspot-list">
                {(['ALL', 'PK Decreased', 'PK Increased', 'Pharmacodynamic'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip-btn btn-sm ${t2Cat === cat ? 'active' : ''}`}
                    onClick={() => setT2Cat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Search size={16} aria-hidden="true" />
              <input
                id="t2-search"
                name="t2Search"
                type="search"
                className="input"
                value={t2Query}
                onChange={(e) => setT2Query(e.target.value)}
                placeholder="Filter Table 71-2 by mechanism or drug (e.g., rifampin, allopurinol, sildenafil)…"
                aria-label="Filter Table 71-2"
              />
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Mechanism</th>
                  <th>Example</th>
                </tr>
              </thead>
              <tbody>
                {filteredT2.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <span
                        className={`badge ${
                          row.categoryShort === 'PK Increased'
                            ? 'badge-danger'
                            : row.categoryShort === 'PK Decreased'
                            ? 'badge-warn'
                            : 'badge-indigo'
                        }`}
                      >
                        {row.categoryShort}
                      </span>
                    </td>
                    <td>
                      <strong>{row.mechanism}</strong>
                    </td>
                    <td>
                      <ul>
                        {row.examples.map((ex) => (
                          <li key={ex}>{ex}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-alt stack-sm" style={{ fontSize: 13 }}>
            <div>{TABLE_71_2_META.footnote}</div>
            <div>
              <strong>Abbreviations:</strong> {TABLE_71_2_META.abbreviations}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE CHECKER */}
      {activeTab === 'checker' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card stack-md">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Search size={16} aria-hidden="true" />
              <input
                id="checker-search"
                name="checkerSearch"
                type="search"
                className="input"
                value={checkerQuery}
                onChange={(e) => setCheckerQuery(e.target.value)}
                placeholder="Search pair: warfarin, clopidogrel, colchicine, digoxin, HLA…"
                aria-label="Search interaction pairs"
              />
            </div>
            <div className="stack-sm" style={{ maxHeight: 480, overflowY: 'auto' }}>
              {filteredPairs.map((pair) => (
                <button
                  key={pair.id}
                  type="button"
                  className={`case-option ${activePair.id === pair.id ? 'correct' : ''}`}
                  onClick={() => setSelectedPairId(pair.id)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>
                      {pair.agentA} + {pair.agentB}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{pair.kind} · {pair.pathway}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="card stack-md">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-teal">{activePair.kind}</span>
              <span
                className={`badge ${
                  activePair.direction === 'Decreased Effect / Failure' ? 'badge-warn' : 'badge-danger'
                }`}
              >
                {activePair.direction}
              </span>
            </div>
            <h2>
              {activePair.agentA} + {activePair.agentB}
            </h2>
            <div className="callout">
              <div className="callout-title">Molecular Pathway</div>
              <div style={{ fontSize: 14 }}>{activePair.pathway}</div>
            </div>
            <div className="card-alt stack-sm">
              <strong>Mechanism</strong>
              <p style={{ margin: 0, fontSize: 14 }}>{activePair.mechanism}</p>
            </div>
            <div className="callout callout-danger">
              <div className="callout-title">Clinical Consequence</div>
              <div style={{ fontSize: 14 }}>{activePair.clinicalConsequence}</div>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              <strong>Harrison&rsquo;s Citation:</strong> {activePair.sourceRef}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CH. 72 PHARMACOGENE COMPENDIUM */}
      {activeTab === 'genes' && (
        <div className="stack-md">
          <div className="card stack-sm">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <strong>Chapter 72 Master Pharmacogene &amp; Target Compendium</strong>
              <span className="badge badge-indigo">Note: Tables e72-1 &amp; e72-2 are online-only in 22e</span>
            </div>
            <div className="hotspot-list">
              {(
                [
                  'ALL',
                  'Pharmacokinetics',
                  'Pharmacodynamics',
                  'Disease Interaction',
                  'Immune ADR',
                  'Tumor / Pathogen',
                  'Drug Target',
                ] as const
              ).map((dom) => (
                <button
                  key={dom}
                  type="button"
                  className={`chip-btn btn-sm ${geneDomain === dom ? 'active-ch72' : ''}`}
                  onClick={() => setGeneDomain(dom)}
                >
                  {dom}
                </button>
              ))}
            </div>
            <input
              id="gene-search"
              name="geneSearch"
              type="search"
              className="input"
              value={geneQuery}
              onChange={(e) => setGeneQuery(e.target.value)}
              placeholder="Search gene, ancestry, or drug (e.g., CYP2C19, Oceania, abacavir, G6PD, PCSK9)…"
              aria-label="Filter pharmacogene compendium"
            />
          </div>

          <div className="grid-2">
            {filteredGenes.map((g) => (
              <div key={g.id} className="card stack-sm">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0 }}>{g.gene}</h3>
                  <span className="badge badge-indigo">{g.domain}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{g.product}</div>
                <div style={{ fontSize: 13.5 }}>
                  <strong>Variant &amp; Ancestry:</strong> {g.variantType}. {g.ancestryNote}.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {g.drugsAffected.map((d) => (
                    <span key={d} className="badge">{d}</span>
                  ))}
                </div>
                <div className="callout callout-ch72" style={{ padding: '8px 12px', fontSize: 13.5 }}>
                  {g.clinicalImpact}
                </div>
                <a href={g.route} className="btn btn-sm">Open Chapter 72 Section</a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
