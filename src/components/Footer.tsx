export default function Footer() {
  return (
    <footer
      style={{
        background: 'rgba(2, 6, 23, 0.95)',
        borderTop: '1px solid rgba(14, 165, 233, 0.1)',
        padding: '48px 0 24px',
        marginTop: 80,
      }}
    >
      <div className="section-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                }}
              >
                📊
              </div>
              <span
                className="gradient-text-brand"
                style={{ fontSize: '1.2rem', fontWeight: 700 }}
              >
                Glass121
              </span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: 280 }}>
              India&apos;s B2B glass industry platform. Discover, compare, and source glass products with AI-powered intelligence.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 16 }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Product Catalog', 'Smart Matcher', 'Quote Generator', 'Daily Rates'].map((label) => (
                <span
                  key={label}
                  style={{ color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer' }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 16 }}>Glass Types</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Float Glass', 'Tempered Glass', 'Laminated Glass', 'Low-E Glass', 'Tinted Glass', 'Frosted Glass'].map((label) => (
                <span key={label} style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 16 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#94a3b8', fontSize: '0.9rem' }}>
                ✉️ info@glass121.com
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#94a3b8', fontSize: '0.9rem' }}>
                📞 +91 98765 43210
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#94a3b8', fontSize: '0.9rem' }}>
                📍 Mumbai, India
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(148, 163, 184, 0.1)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
            © 2026 Glass121. All rights reserved.
          </p>
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
            Built for the Indian Glass Industry 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
