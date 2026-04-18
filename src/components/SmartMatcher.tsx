'use client';

import { useState } from 'react';

interface MatchResult {
  glassType: string;
  thickness: string;
  process: string;
  reasoning: string;
  matchedProducts: { name: string; id: string; price: number }[];
}

const examplePrompts = [
  'I need glass for a 20-story commercial building facade in Mumbai',
  'What glass should I use for a frameless shower enclosure?',
  'Need sound-insulating glass for my office partition near a highway',
  'Looking for energy-efficient glass for a skylight in Rajasthan',
  'What type of glass is best for balcony railings in a high-rise?',
];

export default function SmartMatcher() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState('');

  const handleMatch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query.trim() }),
      });

      if (!res.ok) {
        throw new Error('Failed to get recommendation');
      }

      const data = await res.json();
      setResult(data);
    } catch {
      setError('Unable to get AI recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="glass-card" style={{ padding: 32, marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
            }}
          >
            ✨
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>
              Describe Your Requirement
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Our AI will recommend the perfect glass type, thickness, and process
            </p>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <textarea
            className="glass-input"
            placeholder="E.g., I need glass for a commercial building facade that can withstand high winds and provide thermal insulation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={4}
            style={{
              resize: 'vertical',
              minHeight: 100,
              lineHeight: 1.6,
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            onClick={handleMatch}
            className="btn-primary"
            disabled={loading || !query.trim()}
            style={{
              opacity: loading || !query.trim() ? 0.6 : 1,
              cursor: loading || !query.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? '⏳ Analyzing...' : '🚀 Get Recommendation'}
          </button>

          {query && (
            <button
              onClick={() => { setQuery(''); setResult(null); setError(''); }}
              className="btn-secondary"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {!result && !loading && (
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span style={{ color: '#fbbf24' }}>💡</span>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>Try an example</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {examplePrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setQuery(prompt)}
                className="glass-surface"
                style={{
                  padding: '12px 16px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: '#94a3b8',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ color: '#38bdf8', flexShrink: 0 }}>→</span>
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div
          className="glass-card animate-fade-in-up"
          style={{ padding: 40, textAlign: 'center' }}
        >
          <div className="animate-shimmer" style={{ width: 60, height: 60, borderRadius: 16, margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
            ✨
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#e2e8f0', marginBottom: 8 }}>
            Analyzing Your Requirement...
          </h3>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Our AI is matching your needs against 20+ glass specifications
          </p>
        </div>
      )}

      {error && (
        <div
          className="glass-surface"
          style={{
            padding: 20,
            borderColor: 'rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            fontSize: '0.9rem',
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {result && (
        <div className="animate-fade-in-up">
          <div className="glass-card" style={{ padding: 32, marginBottom: 24 }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#a78bfa' }}>✨</span>
              AI Recommendation
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div className="glass-surface" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>📦</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 4 }}>
                  Glass Type
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f1f5f9' }}>
                  {result.glassType}
                </div>
              </div>

              <div className="glass-surface" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>◆</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 4 }}>
                  Thickness
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f1f5f9' }}>
                  {result.thickness}
                </div>
              </div>

              <div className="glass-surface" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>⚙</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 4 }}>
                  Process
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f1f5f9' }}>
                  {result.process}
                </div>
              </div>
            </div>

            <div className="glass-surface" style={{ padding: 20, marginBottom: 24 }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#38bdf8', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Why This Recommendation
              </h4>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.7 }}>
                {result.reasoning}
              </p>
            </div>

            {result.matchedProducts && result.matchedProducts.length > 0 && (
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
                  Matching Products in Catalog
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {result.matchedProducts.map((mp) => (
                    <div
                      key={mp.id}
                      className="glass-surface"
                      style={{
                        padding: '12px 16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ color: '#e2e8f0', fontWeight: 500 }}>{mp.name}</span>
                      <span style={{ color: '#38bdf8', fontWeight: 600 }}>₹{mp.price}/sqft</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
