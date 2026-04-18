import type { Metadata } from 'next';
import SmartMatcher from '@/components/SmartMatcher';

export const metadata: Metadata = {
  title: 'AI Smart Matcher — Glass121',
  description: 'Get AI-powered glass recommendations. Describe your requirement and get the ideal glass specification.',
};

export default function MatcherPage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container" style={{ maxWidth: 800 }}>
        <div className="section-header animate-fade-in-up">
          <div className="section-label">✨ AI Powered</div>
          <h1 className="section-title">Smart Matcher</h1>
          <p className="section-subtitle">
            Describe your glass requirement in plain English. Our AI analyzes your needs and recommends the perfect specification.
          </p>
          <div className="divider" />
        </div>
        <SmartMatcher />
      </div>
    </section>
  );
}
