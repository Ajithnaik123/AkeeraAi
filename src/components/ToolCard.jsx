import { Bookmark, ExternalLink, GitCompare, Info, Star } from 'lucide-react';

function getInitials(name) {
  return name
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('') || 'AI';
}

function getPricingClass(pricing) {
  if (pricing === 'Open Source') return 'pricing-Open';
  return `pricing-${pricing}`;
}

export default function ToolCard({
  tool,
  categoryMeta,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onOpenDetail,
}) {
  const accent = categoryMeta?.color || '#6366f1';

  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <div className="tool-identity">
          <div
            className="tool-monogram"
            style={{
              background: `linear-gradient(135deg, ${accent}, #312e81)`,
            }}
            aria-hidden="true"
          >
            {getInitials(tool.name)}
          </div>
          <div className="tool-title-wrap">
            <div className="tool-name-row">
              <h3 className="tool-name" title={tool.name}>
                {tool.name}
              </h3>
              {tool.featured && <span className="featured-dot">Top</span>}
            </div>
            <div className="tool-maker">{tool.maker}</div>
          </div>
        </div>

        <div className="card-quick-actions">
          <button
            type="button"
            className={`icon-btn ${isCompared ? 'compared' : ''}`}
            onClick={() => onToggleCompare(tool.id)}
            title={isCompared ? 'Remove from comparison' : 'Compare tool'}
            aria-label={`Compare ${tool.name}`}
          >
            <GitCompare size={15} />
          </button>
          <button
            type="button"
            className={`icon-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSave(tool.id)}
            title={isSaved ? 'Remove bookmark' : 'Bookmark tool'}
            aria-label={`Bookmark ${tool.name}`}
          >
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="tool-badges">
        <span className={`pricing-badge ${getPricingClass(tool.pricing)}`}>{tool.pricing}</span>
        <span className="category-badge">{categoryMeta?.label || tool.category}</span>
        <span className="rating-pill" title="Community rating">
          <Star size={13} fill="currentColor" />
          {tool.rating.toFixed(1)}
        </span>
      </div>

      <p className="tool-desc">{tool.shortDesc}</p>

      <div className="tool-tags">
        {tool.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag-chip">
            #{tag}
          </span>
        ))}
      </div>

      <div className="tool-card-footer">
        <button
          type="button"
          className="btn btn-card"
          onClick={() => onOpenDetail(tool)}
        >
          <Info size={14} />
          Details
        </button>
        <a
          className="btn btn-primary btn-card"
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit
          <ExternalLink size={14} />
        </a>
      </div>
    </article>
  );
}
