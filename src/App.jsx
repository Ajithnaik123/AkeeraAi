import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  Code2,
  Cpu,
  GitCompare,
  Image,
  MessageSquare,
  Moon,
  Music,
  PenTool,
  Plus,
  Search,
  Sparkles,
  Sun,
  Video,
  X,
} from 'lucide-react';
import { CATEGORIES, INITIAL_AI_TOOLS, PRICING_OPTIONS } from './data/aiTools';
import ToolCard from './components/ToolCard';
import ToolDetailModal from './components/ToolDetailModal';
import CompareModal from './components/CompareModal';
import SubmitToolModal from './components/SubmitToolModal';

const ICON_MAP = {
  Sparkles,
  MessageSquare,
  Image,
  Code2,
  Video,
  Music,
  PenTool,
  Briefcase,
  Cpu,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => readStorage('akeeraai_theme', 'dark'));
  const [customTools, setCustomTools] = useState(() => readStorage('akeeraai_custom_tools', []));
  const [savedIds, setSavedIds] = useState(() => readStorage('akeeraai_saved', []));
  const [compareIds, setCompareIds] = useState([]);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activePricing, setActivePricing] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [savedOnly, setSavedOnly] = useState(false);

  const [selectedTool, setSelectedTool] = useState(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  const searchInputRef = useRef(null);

  const allTools = useMemo(() => [...customTools, ...INITIAL_AI_TOOLS], [customTools]);

  const categoryMap = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c.id, c])),
    []
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('akeeraai_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('akeeraai_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('akeeraai_custom_tools', JSON.stringify(customTools));
  }, [customTools]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSelectedTool(null);
        setIsCompareOpen(false);
        setIsSubmitOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: allTools.length };
    for (const tool of allTools) {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    }
    return counts;
  }, [allTools]);

  const freeFriendlyCount = useMemo(
    () =>
      allTools.filter(
        (t) => t.pricing === 'Free' || t.pricing === 'Freemium' || t.pricing === 'Open Source'
      ).length,
    [allTools]
  );

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = allTools.filter((tool) => {
      if (savedOnly && !savedIds.includes(tool.id)) return false;
      if (activeCategory !== 'all' && tool.category !== activeCategory) return false;
      if (activePricing !== 'All' && tool.pricing !== activePricing) return false;

      if (!query) return true;
      const haystack = [
        tool.name,
        tool.maker,
        tool.shortDesc,
        tool.bestFor,
        ...(tool.tags || []),
        categoryMap[tool.category]?.label || '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    const sorted = [...list];
    if (sortBy === 'featured') {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'free') {
      const order = { Free: 0, 'Open Source': 1, Freemium: 2, Paid: 3 };
      sorted.sort(
        (a, b) => (order[a.pricing] ?? 9) - (order[b.pricing] ?? 9) || b.rating - a.rating
      );
    }

    return sorted;
  }, [allTools, search, activeCategory, activePricing, sortBy, savedOnly, savedIds, categoryMap]);

  const compareTools = useMemo(
    () => compareIds.map((id) => allTools.find((t) => t.id === id)).filter(Boolean),
    [compareIds, allTools]
  );

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleAddTool = (newTool) => {
    setCustomTools((prev) => [newTool, ...prev]);
    setActiveCategory('all');
    setActivePricing('All');
    setSavedOnly(false);
    setSearch('');
  };

  const resetFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setActivePricing('All');
    setSavedOnly(false);
  };

  return (
    <div className="app-shell">
      <div className="ambient-bg" />

      <header className="navbar">
        <div className="navbar-inner">
          <a href="#top" className="brand" onClick={(e) => { e.preventDefault(); resetFilters(); }}>
            <div className="brand-logo">
              <Sparkles size={20} />
            </div>
            <div>
              <span className="brand-title">AkeeraAI</span>
              <span className="brand-sub">{allTools.length}+ Curated AI Tools</span>
            </div>
          </a>

          <div className="nav-actions">
            <button
              type="button"
              className={`btn ${savedOnly ? 'btn-active' : ''}`}
              onClick={() => setSavedOnly((v) => !v)}
            >
              <Bookmark size={16} fill={savedOnly ? 'currentColor' : 'none'} />
              Saved
              <span className="badge-count">{savedIds.length}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsSubmitOpen(true)}
            >
              <Plus size={16} />
              Add Tool
            </button>

            <button
              type="button"
              className="btn btn-icon"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-pill">
            <Sparkles size={14} />
            <span>{allTools.length} Verified AI Tools Across {CATEGORIES.length - 1} Categories</span>
          </div>

          <h1 className="hero-title">
            Discover the Best <span className="hero-gradient">AI Tools</span> in One Place
          </h1>
          <p className="hero-subtitle">
            Search, filter, bookmark, and compare top AI assistants, image &amp; video generators,
            coding copilots, voice studios, and workflow agents.
          </p>

          <div className="search-wrap">
            <Search size={19} className="search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              placeholder="Search 48+ AI tools by name, use case, maker, or tag (e.g. coding, video, free)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch('')}
              >
                Clear
              </button>
            ) : (
              <span className="search-kbd">Press /</span>
            )}
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{allTools.length}+</div>
              <div className="stat-label">AI Tools Listed</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{CATEGORIES.length - 1}</div>
              <div className="stat-label">Specialized Categories</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{freeFriendlyCount}</div>
              <div className="stat-label">Free / Freemium / OSS</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{savedIds.length}</div>
              <div className="stat-label">Your Bookmarks</div>
            </div>
          </div>
        </section>

        <section className="filters-section" aria-label="Filter AI tools">
          <div className="category-pills">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Sparkles;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <Icon size={15} />
                  <span>{cat.label}</span>
                  <span className="cat-count">{categoryCounts[cat.id] || 0}</span>
                </button>
              );
            })}
          </div>

          <div className="subfilters-row">
            <div className="pricing-chips">
              {PRICING_OPTIONS.map((price) => (
                <button
                  key={price}
                  type="button"
                  className={`chip ${activePricing === price ? 'active' : ''}`}
                  onClick={() => setActivePricing(price)}
                >
                  {price === 'All' ? 'All Pricing' : price}
                </button>
              ))}
            </div>

            <div className="controls-right">
              <span className="results-meta">
                Showing <strong>{filteredTools.length}</strong> of {allTools.length} tools
              </span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort AI tools"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="free">Sort: Free &amp; Open First</option>
                <option value="name">Sort: Name (A–Z)</option>
              </select>
            </div>
          </div>
        </section>

        {filteredTools.length > 0 ? (
          <section className="tools-grid" aria-label="AI tools directory">
            {filteredTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                categoryMeta={categoryMap[tool.category]}
                isSaved={savedIds.includes(tool.id)}
                isCompared={compareIds.includes(tool.id)}
                onToggleSave={toggleSave}
                onToggleCompare={toggleCompare}
                onOpenDetail={setSelectedTool}
              />
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <Search size={34} color="var(--text-soft)" />
            <h3>No matching AI tools found</h3>
            <p>
              Try clearing your search query or switching category and pricing filters.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      {compareTools.length > 0 && (
        <div className="compare-bar">
          <div className="compare-items">
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              Compare ({compareTools.length}/3):
            </span>
            {compareTools.map((tool) => (
              <span key={tool.id} className="compare-chip">
                {tool.name}
                <button
                  type="button"
                  onClick={() => toggleCompare(tool.id)}
                  aria-label={`Remove ${tool.name} from compare`}
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={() => setCompareIds([])}>
              Clear
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsCompareOpen(true)}
            >
              <GitCompare size={15} />
              Compare Now
            </button>
          </div>
        </div>
      )}

      <ToolDetailModal
        tool={selectedTool}
        categoryMeta={selectedTool ? categoryMap[selectedTool.category] : null}
        isSaved={selectedTool ? savedIds.includes(selectedTool.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setSelectedTool(null)}
      />

      {isCompareOpen && (
        <CompareModal
          tools={compareTools}
          categoryMap={categoryMap}
          onClose={() => setIsCompareOpen(false)}
        />
      )}

      <SubmitToolModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onAddTool={handleAddTool}
      />
    </div>
  );
}
