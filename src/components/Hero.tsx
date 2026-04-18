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
          background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(14, 165, 233, 0.08), transparent)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.05), transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04), transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div
          className="animate-fade-in-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 20px',
            borderRadius: 30,
            background: 'rgba(14, 165, 233, 0.08)',
            border: '1px solid rgba(14, 165, 233, 0.15)',
            marginBottom: 28,
            fontSize: '0.85rem',
            color: '#38bdf8',
            fontWeight: 500,
          }}
        >
          ✨ AI-Powered B2B Glass Platform
        </div>

        <h1
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: '-0.03em',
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
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#94a3b8',
            maxWidth: 600,
            margin: '0 auto 40px',
            lineHeight: 1.7,
            animationDelay: '0.2s',
          }}
        >
          India&apos;s first AI-powered B2B platform for the glass industry. Browse 20+ glass types,
          get instant smart recommendations, and generate accurate quotes in seconds.
        </p>

        <div
          className="animate-fade-in-up"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
            animationDelay: '0.3s',
          }}
        >
          <Link href="/catalog" className="btn-primary">
            📦 Browse Catalog →
          </Link>
          <Link href="/matcher" className="btn-secondary">
            ✨ Try Smart Matcher
          </Link>
          <Link href="/quote" className="btn-secondary">
            🧮 Get a Quote
          </Link>
        </div>

        <div
          className="animate-fade-in-up"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 48,
            marginTop: 64,
            flexWrap: 'wrap',
            animationDelay: '0.4s',
          }}
        >
          {[
            { value: '20+', label: 'Glass Products' },
            { value: '6', label: 'Glass Types' },
            { value: '3', label: 'Verified Vendors' },
            { value: 'AI', label: 'Smart Matching' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div
                className="gradient-text-brand"
                style={{ fontSize: '2rem', fontWeight: 800 }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
