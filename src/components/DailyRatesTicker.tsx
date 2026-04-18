import { dailyRates } from '@/data/dailyRates';

export default function DailyRatesTicker() {
  const items = [...dailyRates, ...dailyRates];

  return (
    <div
      style={{
        overflow: 'hidden',
        background: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(14, 165, 233, 0.05)',
        borderBottom: '1px solid rgba(14, 165, 233, 0.05)',
        padding: '14px 0',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 80,
          background: 'linear-gradient(90deg, var(--bg-primary), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 80,
          background: 'linear-gradient(270deg, var(--bg-primary), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          gap: 36,
          animation: 'ticker-scroll 60s linear infinite',
          width: 'max-content',
        }}
      >
        {items.map((rate, i) => (
          <div
            key={`${rate.id}-${i}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              whiteSpace: 'nowrap',
              padding: '2px 0',
            }}
          >
            <span style={{ fontWeight: 600, color: '#cbd5e1', fontSize: '0.83rem', letterSpacing: '-0.01em' }}>
              {rate.glassType} {rate.thickness}mm
            </span>
            <span style={{ fontWeight: 700, color: '#38bdf8', fontSize: '0.88rem', letterSpacing: '-0.02em' }}>
              ${rate.rate.toFixed(2)}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
                fontSize: '0.76rem',
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 6,
                background: rate.change > 0
                  ? 'rgba(16, 185, 129, 0.08)'
                  : rate.change < 0
                    ? 'rgba(248, 113, 113, 0.08)'
                    : 'transparent',
                color: rate.change > 0 ? '#34d399' : rate.change < 0 ? '#f87171' : '#475569',
              }}
            >
              {rate.change > 0 ? '↑' : rate.change < 0 ? '↓' : '—'}
              {rate.change > 0 ? '+' : ''}{rate.change}%
            </span>

            <span style={{ color: 'rgba(51, 65, 85, 0.4)', fontSize: '0.4rem' }}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
}
