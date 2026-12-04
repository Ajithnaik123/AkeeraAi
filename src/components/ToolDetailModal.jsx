import { Bookmark, CheckCircle2, ExternalLink, Star, X } from 'lucide-react';

export default function ToolDetailModal({
  tool,
  categoryMeta,
  isSaved,
  onToggleSave,
  onClose,
}) {
  if (!tool) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif' }}>{tool.name}</h2>
              <span className="category-badge">{categoryMeta?.label || tool.category}</span>
              <span className="rating-pill">
                <Star size={14} fill="currentColor" />
                {tool.rating.toFixed(1)}
              </span>
            </div>
            <p style={{ margin: '6px 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              by <strong>{tool.maker}</strong> • {tool.priceDetail || tool.pricing}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: 0, lineHeight: 1.65, color: 'var(--text)' }}>{tool.shortDesc}</p>

        <div className="modal-section">
          <h4>Best For</h4>
          <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.5 }}>{tool.bestFor}</p>
        </div>

        {tool.features?.length > 0 && (
          <div className="modal-section">
            <h4>Key Capabilities</h4>
            <ul className="feature-list">
              {tool.features.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="modal-section">
          <h4>Tags</h4>
          <div className="tool-tags">
            {tool.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '22px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${isSaved ? 'btn-active' : ''}`}
            onClick={() => onToggleSave(tool.id)}
          >
            <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save Bookmark'}
          </button>
          <a
            className="btn btn-primary"
            style={{ flex: 1 }}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {tool.name}
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
