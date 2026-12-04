import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { CATEGORIES, PRICING_OPTIONS } from '../data/aiTools';

const selectableCategories = CATEGORIES.filter((c) => c.id !== 'all');
const selectablePricing = PRICING_OPTIONS.filter((p) => p !== 'All');

export default function SubmitToolModal({ isOpen, onClose, onAddTool }) {
  const [name, setName] = useState('');
  const [maker, setMaker] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('chat');
  const [pricing, setPricing] = useState('Freemium');
  const [shortDesc, setShortDesc] = useState('');
  const [tagsText, setTagsText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !url.trim() || !shortDesc.trim()) return;

    const normalizedUrl = /^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 3);

    onAddTool({
      id: `custom-${Date.now()}`,
      name: name.trim(),
      maker: maker.trim() || 'Community',
      category,
      pricing,
      priceDetail: `${pricing} • Community added`,
      rating: 4.8,
      featured: false,
      url: normalizedUrl,
      shortDesc: shortDesc.trim(),
      bestFor: 'Custom workflow & exploration',
      features: ['Added by you to this directory'],
      tags: tags.length > 0 ? tags : ['AI', 'Custom'],
    });

    setName('');
    setMaker('');
    setUrl('');
    setShortDesc('');
    setTagsText('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif' }}>Add an AI Tool</h2>
            <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Expand your personal directory. Saved locally in your browser.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="tool-name">Tool Name *</label>
              <input
                id="tool-name"
                required
                placeholder="e.g. Groq"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="tool-maker">Creator / Company</label>
              <input
                id="tool-maker"
                placeholder="e.g. Groq Inc."
                value={maker}
                onChange={(e) => setMaker(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="tool-url">Website URL *</label>
            <input
              id="tool-url"
              required
              placeholder="https://groq.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="tool-cat">Category</label>
              <select
                id="tool-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {selectableCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="tool-price">Pricing Model</label>
              <select
                id="tool-price"
                value={pricing}
                onChange={(e) => setPricing(e.target.value)}
              >
                {selectablePricing.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="tool-desc">Short Description *</label>
            <textarea
              id="tool-desc"
              rows={3}
              required
              placeholder="What does this AI tool do best?"
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="tool-tags">Tags (comma separated)</label>
            <input
              id="tool-tags"
              placeholder="Fast Inference, LLM, API"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              Add Tool
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
