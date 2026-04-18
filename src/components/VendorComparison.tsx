import { vendors } from '@/data/vendors';

export default function VendorComparison() {
  const bestPrice = vendors.reduce((min, v) => v.priceMultiplier < min.priceMultiplier ? v : min, vendors[0]);
  const fastest = vendors.reduce((min, v) => v.deliveryDays < min.deliveryDays ? v : min, vendors[0]);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 20,
      }}
    >
      {vendors.map((vendor, i) => {
        const isBestPrice = vendor.id === bestPrice.id;
        const isFastest = vendor.id === fastest.id;

        return (
          <div
            key={vendor.id}
            className="glass-card glass-card-hover animate-fade-in-up"
            style={{
              padding: 24,
              position: 'relative',
              overflow: 'visible',
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {isBestPrice && (
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 20,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: '#34d399',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  💰 Best Price
                </span>
              )}
              {isFastest && (
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 20,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    background: 'rgba(14, 165, 233, 0.15)',
                    color: '#38bdf8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  ⚡ Fastest Delivery
                </span>
              )}
            </div>

            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 6 }}>
              {vendor.name}
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
              <span style={{ color: '#64748b', fontSize: '0.85rem' }}>📍 {vendor.location}</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div className="glass-surface" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ color: '#fbbf24', marginBottom: 4 }}>⭐</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>{vendor.rating}</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Rating</div>
              </div>
              <div className="glass-surface" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ color: '#38bdf8', marginBottom: 4 }}>🕐</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>{vendor.deliveryDays} days</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Delivery</div>
              </div>
              <div className="glass-surface" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ color: '#a78bfa', marginBottom: 4 }}>📦</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>{vendor.minOrderQty}</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Min Order</div>
              </div>
              <div className="glass-surface" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ color: '#34d399', marginBottom: 4 }}>🚛</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: vendor.priceMultiplier < 1 ? '#34d399' : vendor.priceMultiplier > 1 ? '#f87171' : '#f1f5f9' }}>
                  {vendor.priceMultiplier < 1 ? `${Math.round((1 - vendor.priceMultiplier) * 100)}% less` : vendor.priceMultiplier > 1 ? `${Math.round((vendor.priceMultiplier - 1) * 100)}% more` : 'Base'}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Price Diff</div>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
                Specialties
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {vendor.specialties.map((s) => (
                  <span
                    key={s}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: '0.75rem',
                      background: 'rgba(148, 163, 184, 0.06)',
                      color: '#94a3b8',
                      border: '1px solid rgba(148, 163, 184, 0.1)',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
                Certifications
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {vendor.certifications.map((c) => (
                  <span
                    key={c}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      background: 'rgba(14, 165, 233, 0.08)',
                      color: '#38bdf8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    🏆 {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
