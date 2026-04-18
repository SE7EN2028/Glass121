import { dailyRates } from '@/data/dailyRates';

export default function DailyRatesTicker() {
  const items = [...dailyRates, ...dailyRates];

  return (
    <div
      style={{
        overflow: 'hidden',
        background: 'rgba(15, 23, 42, 0.6)',
        borderTop: '1px solid rgba(14, 165, 233, 0.08)',
        borderBottom: '1px solid rgba(14, 165, 233, 0.08)',
        padding: '12px 0',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 32,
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
              gap: 12,
              whiteSpace: 'nowrap',
              padding: '4px 0',
            }}
          >
            <span style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.85rem' }}>
              {rate.glassType} {rate.thickness}mm
            </span>
            <span style={{ fontWeight: 700, color: '#38bdf8', fontSize: '0.9rem' }}>
              ₹{rate.rate}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{rate.unit}</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 2,
                fontSize: '0.8rem',
                fontWeight: 600,
                color: rate.change > 0 ? '#34d399' : rate.change < 0 ? '#f87171' : '#64748b',
              }}
            >
              {rate.change > 0 ? '▲' : rate.change < 0 ? '▼' : '—'}
              {rate.change > 0 ? '+' : ''}{rate.change}%
            </span>

            <span style={{ color: '#334155', fontSize: '0.6rem' }}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
}
