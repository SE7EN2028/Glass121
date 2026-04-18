'use client';

import { useState, useMemo } from 'react';
import { glassProducts, glassTypes, thicknessOptions, processOptions, applicationOptions } from '@/data/products';
import type { GlassType, Process, Application } from '@/data/products';
import ProductCard from './ProductCard';

type SortOption = 'name' | 'price-low' | 'price-high' | 'thickness';

export default function ProductCatalog() {
  const [search, setSearch] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<GlassType[]>([]);
  const [selectedThickness, setSelectedThickness] = useState<number[]>([]);
  const [selectedProcesses, setSelectedProcesses] = useState<Process[]>([]);
  const [selectedApplications, setSelectedApplications] = useState<Application[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [showFilters, setShowFilters] = useState(false);

  const toggleFilter = <T,>(arr: T[], item: T, setter: (val: T[]) => void) => {
    setter(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const clearAllFilters = () => {
    setSearch('');
    setSelectedTypes([]);
    setSelectedThickness([]);
    setSelectedProcesses([]);
    setSelectedApplications([]);
    setSortBy('name');
  };

  const activeFilterCount =
    selectedTypes.length + selectedThickness.length + selectedProcesses.length + selectedApplications.length;

  const filtered = useMemo(() => {
    let result = [...glassProducts];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.applications.some((a) => a.toLowerCase().includes(q))
      );
    }

    if (selectedTypes.length > 0) {
      result = result.filter((p) => selectedTypes.includes(p.type));
    }
    if (selectedThickness.length > 0) {
      result = result.filter((p) => selectedThickness.includes(p.thickness));
    }
    if (selectedProcesses.length > 0) {
      result = result.filter((p) => selectedProcesses.includes(p.process));
    }
    if (selectedApplications.length > 0) {
      result = result.filter((p) => p.applications.some((a) => selectedApplications.includes(a)));
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'thickness':
        result.sort((a, b) => a.thickness - b.thickness);
        break;
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, selectedTypes, selectedThickness, selectedProcesses, selectedApplications, sortBy]);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 24,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: 1, minWidth: 240, position: 'relative' }}>
          <span
            style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '1rem' }}
          >
            🔍
          </span>
          <input
            className="glass-input"
            placeholder="Search glass products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 42 }}
          />
        </div>

        <select
          className="glass-input"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          style={{ width: 'auto', minWidth: 160, cursor: 'pointer' }}
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low → High</option>
          <option value="price-high">Price: High → Low</option>
          <option value="thickness">Thickness</option>
        </select>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn-secondary"
          style={{ position: 'relative' }}
        >
          ⚙ Filters
          {activeFilterCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -6,
                right: -6,
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: '#0ea5e9',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div
          className="glass-surface"
          style={{ padding: 24, marginBottom: 24 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#e2e8f0' }}>Filter Products</h3>
            {activeFilterCount > 0 && (
              <button
                onClick={clearAllFilters}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 12px',
                  borderRadius: 6,
                  fontSize: '0.8rem',
                  color: '#f87171',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                ✕ Clear All
              </button>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 24,
            }}
          >
            <FilterSection title="Glass Type">
              {glassTypes.map((type) => (
                <FilterChip
                  key={type}
                  label={type}
                  active={selectedTypes.includes(type)}
                  onClick={() => toggleFilter(selectedTypes, type, setSelectedTypes)}
                />
              ))}
            </FilterSection>

            <FilterSection title="Thickness">
              {thicknessOptions.map((t) => (
                <FilterChip
                  key={t}
                  label={`${t}mm`}
                  active={selectedThickness.includes(t)}
                  onClick={() => toggleFilter(selectedThickness, t, setSelectedThickness)}
                />
              ))}
            </FilterSection>

            <FilterSection title="Process">
              {processOptions.map((p) => (
                <FilterChip
                  key={p}
                  label={p}
                  active={selectedProcesses.includes(p)}
                  onClick={() => toggleFilter(selectedProcesses, p, setSelectedProcesses)}
                />
              ))}
            </FilterSection>

            <FilterSection title="Application">
              {applicationOptions.map((a) => (
                <FilterChip
                  key={a}
                  label={a}
                  active={selectedApplications.includes(a)}
                  onClick={() => toggleFilter(selectedApplications, a, setSelectedApplications)}
                />
              ))}
            </FilterSection>
          </div>
        </div>
      )}

      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '0.9rem', color: '#64748b' }}>
          Showing <strong style={{ color: '#e2e8f0' }}>{filtered.length}</strong> of {glassProducts.length} products
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      ) : (
        <div
          className="glass-surface"
          style={{ padding: 60, textAlign: 'center' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#e2e8f0', marginBottom: 8 }}>
            No products found
          </h3>
          <p style={{ color: '#94a3b8', marginBottom: 20 }}>
            Try adjusting your filters or search terms
          </p>
          <button onClick={clearAllFilters} className="btn-primary">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h4 style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
        {title}
      </h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{children}</div>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 14px',
        borderRadius: 8,
        fontSize: '0.82rem',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        background: active ? 'rgba(14, 165, 233, 0.15)' : 'rgba(148, 163, 184, 0.06)',
        color: active ? '#38bdf8' : '#94a3b8',
        border: `1px solid ${active ? 'rgba(14, 165, 233, 0.3)' : 'rgba(148, 163, 184, 0.1)'}`,
      }}
    >
      {label}
    </button>
  );
}
