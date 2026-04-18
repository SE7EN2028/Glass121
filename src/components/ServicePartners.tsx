import { servicePartners } from '@/data/servicePartners';

const specialtyEmoji: Record<string, string> = {
  Installer: '👷',
  Fabricator: '🔨',
  Consultant: '💼',
  'Testing & Certification': '🧪',
};

const specialtyColors: Record<string, string> = {
  Installer: '#38bdf8',
  Fabricator: '#a78bfa',
  Consultant: '#34d399',
  'Testing & Certification': '#fbbf24',
};

export default function ServicePartners() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 20,
      }}
    >
      {servicePartners.map((partner, i) => {
        const color = specialtyColors[partner.specialty] || '#38bdf8';

        return (
          <div
            key={partner.id}
            className="glass-card glass-card-hover animate-fade-in-up"
            style={{ padding: 24, cursor: 'pointer', animationDelay: `${i * 0.06}s` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${color}1a`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                {specialtyEmoji[partner.specialty] || '💼'}
              </div>
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {partner.specialty}
                </span>
              </div>
            </div>

            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>
              {partner.name}
            </h3>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                📍 {partner.location}
              </span>
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                🏆 {partner.experience}
              </span>
              <span style={{ fontSize: '0.82rem' }}>
                <span style={{ color: '#fbbf24' }}>⭐ {partner.rating}</span>
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {partner.services.map((service) => (
                <span
                  key={service}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    background: 'rgba(148, 163, 184, 0.06)',
                    color: '#94a3b8',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
