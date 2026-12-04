import { ExternalLink, Star, X } from 'lucide-react';

export default function CompareModal({ tools, categoryMap, onClose }) {
  if (!tools || tools.length === 0) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif' }}>
              Compare AI Tools ({tools.length})
            </h2>
            <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Side-by-side breakdown of pricing, strengths, and key features.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close comparison">
            <X size={18} />
          </button>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {tools.map((t) => (
                  <th key={t.id} style={{ color: 'var(--text)', fontSize: '1rem', width: 'auto' }}>
                    {t.name}
                    <div style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-soft)' }}>
                      {t.maker}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Category</th>
                {tools.map((t) => (
                  <td key={t.id}>{categoryMap[t.category]?.label || t.category}</td>
                ))}
              </tr>
              <tr>
                <th>Pricing</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <strong>{t.pricing}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {t.priceDetail}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Rating</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <span className="rating-pill" style={{ marginLeft: 0 }}>
                      <Star size={13} fill="currentColor" />
                      {t.rating.toFixed(1)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Best For</th>
                {tools.map((t) => (
                  <td key={t.id} style={{ color: 'var(--text-muted)' }}>
                    {t.bestFor}
                  </td>
                ))}
              </tr>
              <tr>
                <th>Highlights</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <ul style={{ margin: 0, paddingLeft: 16, display: 'grid', gap: 4 }}>
                      {(t.features || []).map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th>Website</th>
                {tools.map((t) => (
                  <td key={t.id}>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                      Visit <ExternalLink size={13} />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
