import type { Metadata } from 'next';
import QuoteGenerator from '@/components/QuoteGenerator';

export const metadata: Metadata = {
  title: 'Quote Generator — Glass121',
  description: 'Generate instant glass quotations. Select glass type, thickness, dimensions, and quantity to get a detailed price breakdown with GST.',
};

export default function QuotePage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container" style={{ maxWidth: 800 }}>
        <h1 className="section-title">Quote Generator</h1>
        <p className="section-subtitle">
          Configure your glass specifications and get an instant price estimate with detailed breakdown.
        </p>
        <QuoteGenerator />
      </div>
    </section>
  );
}
