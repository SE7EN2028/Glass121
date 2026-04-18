import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'rgba(3, 7, 18, 0.95)',
        borderTop: '1px solid rgba(14, 165, 233, 0.06)',
        padding: '60px 0 28px',
        marginTop: 80,
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 200,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(14, 165, 233, 0.3), transparent)',
        }}
      />
      <div className="section-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 48,
            marginBottom: 52,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                  boxShadow: '0 0 16px rgba(14, 165, 233, 0.15)',
                }}
              >
                ◆
              </div>
              <span
                className="gradient-text-brand"
                style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.03em' }}
              >
                Glass121
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.8, maxWidth: 280 }}>
              The global B2B platform for the glass industry. Discover, compare, and source glass products with AI-powered intelligence.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 700, marginBottom: 20, fontSize: '0.9rem', letterSpacing: '0.02em' }}>
              Platform
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Product Catalog', href: '/catalog' },
                { label: 'Smart Matcher', href: '/matcher' },
                { label: 'Quote Generator', href: '/quote' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{
                    color: '#64748b',
                    fontSize: '0.88rem',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 700, marginBottom: 20, fontSize: '0.9rem', letterSpacing: '0.02em' }}>
              Glass Types
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, rowGap: 14 }}>
              {['Float', 'Tempered', 'Laminated', 'Low-E', 'Tinted', 'Frosted'].map((label) => (
                <span key={label} style={{ color: '#64748b', fontSize: '0.85rem' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 700, marginBottom: 20, fontSize: '0.9rem', letterSpacing: '0.02em' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#64748b', fontSize: '0.88rem' }}>
                <span style={{ opacity: 0.7 }}>✉️</span> info@glass121.com
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#64748b', fontSize: '0.88rem' }}>
                <span style={{ opacity: 0.7 }}>📞</span> +1 (800) 121-4567
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#64748b', fontSize: '0.88rem' }}>
                <span style={{ opacity: 0.7 }}>📍</span> London, United Kingdom
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(148, 163, 184, 0.06)',
            paddingTop: 28,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ color: '#475569', fontSize: '0.82rem' }}>
            © 2026 Glass121. All rights reserved.
          </p>
          <p style={{ color: '#475569', fontSize: '0.82rem' }}>
            Serving the global glass industry 🌍
          </p>
        </div>
      </div>
    </footer>
  );
}
