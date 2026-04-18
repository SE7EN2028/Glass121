import type { GlassProduct } from '@/data/products';

function getTypeBadgeClass(type: string): string {
  const map: Record<string, string> = {
    Float: 'badge-float',
    Tempered: 'badge-tempered',
    Laminated: 'badge-laminated',
    Tinted: 'badge-tinted',
    'Low-E': 'badge-low-e',
    Frosted: 'badge-frosted',
  };
  return map[type] || 'badge-float';
}

function getAvailabilityBadgeClass(availability: string): string {
  const map: Record<string, string> = {
    'In Stock': 'badge-in-stock',
    'Made to Order': 'badge-made-to-order',
    Limited: 'badge-limited',
  };
  return map[availability] || 'badge-in-stock';
}

function getGlassGradient(type: string): string {
  const gradients: Record<string, string> = {
    Float: 'linear-gradient(135deg, #1e3a5f, #2563eb, #93c5fd)',
    Tempered: 'linear-gradient(135deg, #4a1a2e, #dc2626, #fca5a5)',
    Laminated: 'linear-gradient(135deg, #3b1d6e, #7c3aed, #c4b5fd)',
    Tinted: 'linear-gradient(135deg, #4a3000, #d97706, #fde68a)',
    'Low-E': 'linear-gradient(135deg, #064e3b, #059669, #6ee7b7)',
    Frosted: 'linear-gradient(135deg, #334155, #64748b, #cbd5e1)',
  };
  return gradients[type] || gradients.Float;
}

interface ProductCardProps {
  product: GlassProduct;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <div
      className="glass-card glass-card-hover animate-fade-in-up"
      style={{ overflow: 'hidden', cursor: 'pointer', animationDelay: `${index * 0.04}s` }}
    >
      <div
        style={{
          height: 180,
          background: getGlassGradient(product.type),
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)',
            pointerEvents: 'none',
          }}
        />
        <span style={{ fontSize: '3rem', opacity: 0.3 }}>📦</span>

        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span className={`badge ${getTypeBadgeClass(product.type)}`}>{product.type}</span>
        </div>

        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <span className={`badge ${getAvailabilityBadgeClass(product.availability)}`}>
            {product.availability}
          </span>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: 8,
            lineHeight: 1.3,
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            fontSize: '0.85rem',
            color: '#94a3b8',
            lineHeight: 1.6,
            marginBottom: 16,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>

        <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#64748b' }}>
            <span style={{ color: '#38bdf8' }}>◆</span> {product.thickness}mm
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#64748b' }}>
            <span style={{ color: '#38bdf8' }}>📏</span> {product.size}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#64748b' }}>
            <span style={{ color: '#38bdf8' }}>⚙</span> {product.process}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {product.applications.map((app) => (
            <span
              key={app}
              style={{
                padding: '3px 10px',
                borderRadius: 6,
                fontSize: '0.72rem',
                fontWeight: 500,
                background: 'rgba(148, 163, 184, 0.08)',
                color: '#94a3b8',
                border: '1px solid rgba(148, 163, 184, 0.1)',
              }}
            >
              {app}
            </span>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 16,
            borderTop: '1px solid rgba(148, 163, 184, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: '1.3rem', fontWeight: 700, color: '#38bdf8' }}>
              ₹{product.basePrice}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>/sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
}
