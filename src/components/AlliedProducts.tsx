import { alliedProducts } from '@/data/alliedProducts';

const categoryEmoji: Record<string, string> = {
  Sealants: '🛒',
  Hardware: '🔧',
  Profiles: '📐',
  Spacers: '◆',
  Films: '🎞',
};

export default function AlliedProducts() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 20,
      }}
    >
      {alliedProducts.map((product, i) => (
        <div
          key={product.id}
          className="glass-card glass-card-hover animate-fade-in-up"
          style={{ padding: 24, cursor: 'pointer', animationDelay: `${i * 0.06}s` }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'rgba(14, 165, 233, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8',
                fontSize: '1.5rem',
              }}
            >
              {categoryEmoji[product.category] || '📦'}
            </div>
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {product.category}
              </span>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>
            {product.name}
          </h3>

          <p
            style={{
              fontSize: '0.85rem',
              color: '#94a3b8',
              lineHeight: 1.6,
              marginBottom: 16,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.description}
          </p>

          <div
            style={{
              paddingTop: 14,
              borderTop: '1px solid rgba(148, 163, 184, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Starting from</span>
            <span style={{ fontSize: '1rem', fontWeight: 700, color: '#38bdf8' }}>{product.startingPrice}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
