import React, { useEffect, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut, X } from 'lucide-react';
import { FigureMeta, getFigureSrc, getFigureSrcSet } from '../../data/figures';

interface FigureLightboxProps {
  figure: FigureMeta | null;
  onClose: () => void;
}

export const FigureLightbox: React.FC<FigureLightboxProps> = ({ figure, onClose }) => {
  const [zoom, setZoom] = useState<1 | 1.5 | 2 | 3>(1);

  useEffect(() => {
    setZoom(1);
  }, [figure?.id]);

  useEffect(() => {
    if (!figure) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [figure, onClose]);

  if (!figure) return null;

  const levels: (1 | 1.5 | 2 | 3)[] = [1, 1.5, 2, 3];
  const idx = levels.indexOf(zoom);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${figure.number} zoomed plate`}
      onClick={onClose}
    >
      <div className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ minWidth: 0 }}>
            <span className="badge badge-teal" style={{ marginRight: 8 }}>
              {figure.number} · p. {figure.page}
            </span>
            <strong>{figure.title}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              className="btn btn-sm"
              disabled={idx === 0}
              onClick={() => setZoom(levels[Math.max(0, idx - 1)])}
              aria-label="Zoom out"
            >
              <ZoomOut size={15} />
            </button>
            <span className="badge tabular-nums">{zoom}×</span>
            <button
              type="button"
              className="btn btn-sm"
              disabled={idx === levels.length - 1}
              onClick={() => setZoom(levels[Math.min(levels.length - 1, idx + 1)])}
              aria-label="Zoom in"
            >
              <ZoomIn size={15} />
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close figure lightbox">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 10,
              border: '1px solid var(--hairline)',
              padding: 12,
              overflow: 'auto',
              maxHeight: '58dvh',
            }}
          >
            <img
              src={getFigureSrc(figure.id, '3x')}
              alt={`${figure.number}: ${figure.title}`}
              style={{
                width: `${zoom * 100}%`,
                maxWidth: 'none',
                height: 'auto',
                marginInline: 'auto',
              }}
            />
          </div>
          <p className="figure-caption">{figure.caption}</p>
          {figure.credit && <p className="figure-credit">{figure.credit}</p>}
        </div>
      </div>
    </div>
  );
};

interface FigureCardProps {
  figure: FigureMeta;
  onZoom: (figure: FigureMeta) => void;
  compact?: boolean;
}

export const FigureCard: React.FC<FigureCardProps> = ({ figure, onZoom, compact = false }) => {
  return (
    <figure className="figure-card" style={{ margin: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className={`badge ${figure.chapter === '72' ? 'badge-indigo' : 'badge-teal'}`}>
            {figure.number}
          </span>
          <span className="badge">Book p. {figure.page}</span>
        </div>
        <button type="button" className="btn btn-sm" onClick={() => onZoom(figure)}>
          <Maximize2 size={14} aria-hidden="true" />
          <span>Inspect Plate</span>
        </button>
      </div>

      <div className="figure-frame">
        <img
          src={getFigureSrc(figure.id, '2x')}
          srcSet={getFigureSrcSet(figure.id)}
          sizes="(max-width: 700px) 92vw, (max-width: 1180px) 60vw, 560px"
          alt={`${figure.number}: ${figure.title}`}
          className="figure-img"
          style={{ aspectRatio: figure.aspectRatio }}
        />
      </div>

      <figcaption className="stack-sm">
        <strong style={{ fontSize: 14.5 }}>{figure.title}</strong>
        <p className="figure-caption">{figure.caption}</p>
        {figure.credit && <p className="figure-credit">{figure.credit}</p>}
        {!compact && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            <a href={`#/labs?lab=${figure.labId}`} className="btn btn-sm btn-primary">
              Open {figure.labTitle}
            </a>
            <a href={figure.chapterRoute} className="btn btn-sm">
              Jump to Textbook Section
            </a>
          </div>
        )}
      </figcaption>
    </figure>
  );
};
