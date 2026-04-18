import Hero from '@/components/Hero';
import DailyRatesTicker from '@/components/DailyRatesTicker';
import VendorComparison from '@/components/VendorComparison';
import AlliedProducts from '@/components/AlliedProducts';
import ServicePartners from '@/components/ServicePartners';

export default function Home() {
  return (
    <>
      <Hero />

      <DailyRatesTicker />

      <section style={{ padding: '80px 0' }}>
        <div className="section-container">
          <div className="section-header animate-fade-in-up">
            <div className="section-label">🏢 Verified Partners</div>
            <h2 className="section-title">Trusted Glass Vendors</h2>
            <p className="section-subtitle">
              Compare pricing, delivery times, and certifications from our vetted global suppliers
            </p>
            <div className="divider" />
          </div>
          <VendorComparison />
        </div>
      </section>

      <section style={{ padding: '0 0 80px' }}>
        <div className="section-container">
          <div className="section-header animate-fade-in-up">
            <div className="section-label">🔧 Accessories</div>
            <h2 className="section-title">Allied Products</h2>
            <p className="section-subtitle">
              Everything you need alongside glass — sealants, hardware, profiles, spacers, and films
            </p>
            <div className="divider" />
          </div>
          <AlliedProducts />
        </div>
      </section>

      <section style={{ padding: '0 0 80px' }}>
        <div className="section-container">
          <div className="section-header animate-fade-in-up">
            <div className="section-label">👷 Network</div>
            <h2 className="section-title">Service Partners</h2>
            <p className="section-subtitle">
              Expert installers, fabricators, consultants, and testing labs worldwide
            </p>
            <div className="divider" />
          </div>
          <ServicePartners />
        </div>
      </section>
    </>
  );
}
