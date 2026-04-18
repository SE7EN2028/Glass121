import type { Metadata } from 'next';
import ProductCatalog from '@/components/ProductCatalog';

export const metadata: Metadata = {
  title: 'Product Catalog — Glass121',
  description: 'Browse 20+ glass products. Filter by type, thickness, process, and application.',
};

export default function CatalogPage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container">
        <div className="section-header animate-fade-in-up">
          <div className="section-label">📦 Full Range</div>
          <h1 className="section-title">Glass Product Catalog</h1>
          <p className="section-subtitle">
            Browse our complete range of glass products. Filter by type, thickness, size, process, and application.
          </p>
          <div className="divider" />
        </div>
        <ProductCatalog />
      </div>
    </section>
  );
}
