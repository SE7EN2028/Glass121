import Link from 'next/link';

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% 20%, rgba(14, 165, 233, 0.12), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.06), transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.06), transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '20%',
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'rgba(56, 189, 248, 0.5)',
          boxShadow: '0 0 12px rgba(56, 189, 248, 0.3)',
        }}
        className="animate-float"
      />
      <div
        style={{
          position: 'absolute',
          bottom: '30%',
          left: '15%',
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: 'rgba(167, 139, 250, 0.4)',
          boxShadow: '0 0 10px rgba(167, 139, 250, 0.3)',
          animationDelay: '1.5s',
        }}
        className="animate-float"
      />
      <div
        style={{
          position: 'absolute',
          top: '60%',
          right: '30%',
          width: 3,
          height: 3,
          borderRadius: '50%',
          background: 'rgba(251, 191, 36, 0.4)',
          boxShadow: '0 0 8px rgba(251, 191, 36, 0.2)',
          animationDelay: '2.5s',
        }}
        className="animate-float"
      />

      <div style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div
          className="animate-fade-in-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 22px',
            borderRadius: 30,
            background: 'rgba(14, 165, 233, 0.06)',
            border: '1px solid rgba(14, 165, 233, 0.12)',
            marginBottom: 32,
            fontSize: '0.82rem',
            color: '#38bdf8',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px rgba(16, 185, 129, 0.5)' }} />
          AI-Powered B2B Glass Platform
        </div>

        <h1
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            marginBottom: 28,
            letterSpacing: '-0.04em',
            animationDelay: '0.1s',
          }}
        >
          Discover, Compare &{' '}
          <span className="gradient-text">Source Glass</span>{' '}
          Intelligently
        </h1>

        <p
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: '#94a3b8',
            maxWidth: 580,
            margin: '0 auto 44px',
            lineHeight: 1.8,
            animationDelay: '0.2s',
          }}
        >
          The global B2B platform for the glass industry. Browse 20+ glass types,
          get instant AI-powered recommendations, and generate accurate quotes in seconds.
        </p>

        <div
          className="animate-fade-in-up"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            flexWrap: 'wrap',
            animationDelay: '0.3s',
          }}
        >
          <Link href="/catalog" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1rem' }}>
            Browse Catalog →
          </Link>
          <Link href="/matcher" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1rem' }}>
            ✨ Try Smart Matcher
          </Link>
        </div>

        <div
          className="animate-fade-in-up"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 2,
            marginTop: 72,
            animationDelay: '0.4s',
            maxWidth: 560,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {[
            { value: '20+', label: 'Glass Products' },
            { value: '6', label: 'Glass Types' },
            { value: '3', label: 'Vendors' },
            { value: 'AI', label: 'Matching' },
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div
                className="gradient-text-brand stat-value"
              >
                {stat.value}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
