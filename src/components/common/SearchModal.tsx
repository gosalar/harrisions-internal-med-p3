import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { searchPart3, SearchEntry } from '../../data/searchIndex';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const results = searchPart3(query);

  const handleSelect = (entry: SearchEntry) => {
    onNavigate(entry.route);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search Harrison's Part 3 Pharmacology"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <Search size={18} aria-hidden="true" />
            <input
              ref={inputRef}
              id="global-search-input"
              name="globalSearch"
              type="search"
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search drugs (warfarin, codeine), genes (CYP2D6, HLA-B*57:01), ADRs, trials…"
              aria-label="Search query"
            />
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <div className="stack-sm">
            {results.length === 0 ? (
              <p className="lead" style={{ fontSize: 14 }}>
                No matches in Harrison&rsquo;s Part 3 for &ldquo;{query}&rdquo;. Try a drug (e.g., clopidogrel,
                amiodarone, meperidine), gene (CYP2D6, SLCO1B1, TPMT), or concept (steady state, HIT).
              </p>
            ) : (
              results.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className="case-option"
                  onClick={() => handleSelect(entry)}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge badge-teal">{entry.category}</span>
                      <strong>{entry.title}</strong>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 3 }}>
                      {entry.subtitle}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
