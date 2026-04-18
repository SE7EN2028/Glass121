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
          <h2 className="section-title">Verified Vendors</h2>
          <p className="section-subtitle">
            Compare pricing, delivery times, and specialties from our verified glass suppliers
          </p>
          <VendorComparison />
        </div>
      </section>

      <section style={{ padding: '0 0 80px' }}>
        <div className="section-container">
          <h2 className="section-title">Allied Products</h2>
          <p className="section-subtitle">
            Everything you need alongside glass — sealants, hardware, profiles, spacers, and films
          </p>
          <AlliedProducts />
        </div>
      </section>

      <section style={{ padding: '0 0 80px' }}>
        <div className="section-container">
          <h2 className="section-title">Service Partners</h2>
          <p className="section-subtitle">
            Installers, fabricators, consultants, and testing labs to complete your project
          </p>
          <ServicePartners />
        </div>
      </section>
    </>
  );
}
