import type { Metadata } from 'next';
import QuoteGenerator from '@/components/QuoteGenerator';

export const metadata: Metadata = {
  title: 'Quote Generator — Glass121',
  description: 'Generate instant glass quotations with detailed price breakdown and tax.',
};

export default function QuotePage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container" style={{ maxWidth: 800 }}>
        <div className="section-header animate-fade-in-up">
          <div className="section-label">📄 Instant Pricing</div>
          <h1 className="section-title">Quote Generator</h1>
          <p className="section-subtitle">
            Configure your glass specifications and get an instant price estimate with detailed breakdown.
          </p>
          <div className="divider" />
        </div>
        <QuoteGenerator />
      </div>
    </section>
  );
}
