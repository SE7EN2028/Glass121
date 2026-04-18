import type { Metadata } from 'next';
import ProductCatalog from '@/components/ProductCatalog';

export const metadata: Metadata = {
  title: 'Product Catalog — Glass121',
  description: 'Browse 20+ glass products. Filter by type, thickness, process, and application. Float, Tempered, Laminated, Tinted, Low-E, and Frosted glass.',
};

export default function CatalogPage() {
  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="section-container">
        <h1 className="section-title">Glass Product Catalog</h1>
        <p className="section-subtitle">
          Browse our complete range of glass products. Filter by type, thickness, size, process, and application.
        </p>
        <ProductCatalog />
      </div>
    </section>
  );
}
