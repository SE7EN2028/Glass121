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
    Float: 'linear-gradient(135deg, #0c2444 0%, #1e40af 50%, #3b82f6 100%)',
    Tempered: 'linear-gradient(135deg, #3b0a2a 0%, #be123c 50%, #f43f5e 100%)',
    Laminated: 'linear-gradient(135deg, #2e1065 0%, #7c3aed 50%, #a78bfa 100%)',
    Tinted: 'linear-gradient(135deg, #451a03 0%, #d97706 50%, #fbbf24 100%)',
    'Low-E': 'linear-gradient(135deg, #022c22 0%, #059669 50%, #34d399 100%)',
    Frosted: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #94a3b8 100%)',
  };
  return gradients[type] || gradients.Float;
}

function getTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    Float: '◇',
    Tempered: '◈',
    Laminated: '▣',
    Tinted: '◉',
    'Low-E': '⬡',
    Frosted: '◫',
  };
  return icons[type] || '◇';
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
          height: 160,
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
            background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 40%, rgba(255,255,255,0.03) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        />

        <span style={{ fontSize: '2.5rem', opacity: 0.6, zIndex: 1, filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}>
          {getTypeIcon(product.type)}
        </span>

        <div style={{ position: 'absolute', top: 14, left: 14 }}>
          <span className={`badge ${getTypeBadgeClass(product.type)}`}>{product.type}</span>
        </div>

        <div style={{ position: 'absolute', top: 14, right: 14 }}>
          <span className={`badge ${getAvailabilityBadgeClass(product.availability)}`}>
            {product.availability}
          </span>
        </div>
      </div>

      <div style={{ padding: '22px' }}>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: 10,
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            fontSize: '0.84rem',
            color: '#64748b',
            lineHeight: 1.6,
            marginBottom: 18,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>

        <div
          style={{
            display: 'flex',
            gap: 12,
            marginBottom: 14,
            flexWrap: 'wrap',
          }}
        >
          {[
            { icon: '◆', label: `${product.thickness}mm` },
            { icon: '⊞', label: product.size },
            { icon: '⚙', label: product.process },
          ].map((spec) => (
            <span
              key={spec.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: '0.78rem',
                color: '#64748b',
                padding: '4px 10px',
                borderRadius: 8,
                background: 'rgba(14, 165, 233, 0.04)',
                border: '1px solid rgba(14, 165, 233, 0.06)',
              }}
            >
              <span style={{ color: '#38bdf8', fontSize: '0.7rem' }}>{spec.icon}</span>
              {spec.label}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 18 }}>
          {product.applications.map((app) => (
            <span
              key={app}
              style={{
                padding: '3px 10px',
                borderRadius: 6,
                fontSize: '0.7rem',
                fontWeight: 500,
                background: 'rgba(148, 163, 184, 0.04)',
                color: '#94a3b8',
                border: '1px solid rgba(148, 163, 184, 0.06)',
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
            paddingTop: 18,
            borderTop: '1px solid rgba(148, 163, 184, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38bdf8', letterSpacing: '-0.02em' }}>
              ${product.basePrice.toFixed(2)}
            </span>
            <span style={{ fontSize: '0.78rem', color: '#475569' }}>/sqft</span>
          </div>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: '0.78rem',
              fontWeight: 600,
              background: 'rgba(14, 165, 233, 0.08)',
              color: '#38bdf8',
              border: '1px solid rgba(14, 165, 233, 0.12)',
            }}
          >
            View Details →
          </span>
        </div>
      </div>
    </div>
  );
}
