import type { Metadata } from 'next';
import SmartMatcher from '@/components/SmartMatcher';

export const metadata: Metadata = {
  title: 'AI Smart Matcher — Glass121',
  description: 'Get AI-powered glass recommendations. Describe your requirement and our smart matcher will suggest the ideal glass type, thickness, and process.',
};

export default function MatcherPage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container" style={{ maxWidth: 800 }}>
        <h1 className="section-title">AI Smart Matcher</h1>
        <p className="section-subtitle">
          Describe your glass requirement in plain English. Our AI analyzes your needs and recommends the perfect glass specification.
        </p>
        <SmartMatcher />
      </div>
    </section>
  );
}
