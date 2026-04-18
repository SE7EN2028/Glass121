'use client';

import { useState } from 'react';
import { glassTypes, thicknessOptions, processOptions } from '@/data/products';
import type { GlassType, Process } from '@/data/products';

interface QuoteResult {
  glassType: string;
  thickness: number;
  process: string;
  dimensions: { widthMm: number; heightMm: number };
  quantity: number;
  areaSqft: number;
  unitPricePerSqft: number;
  subtotal: number;
  tax: number;
  taxRate: string;
  total: number;
  currency: string;
}

export default function QuoteGenerator() {
  const [glassType, setGlassType] = useState<GlassType>('Float');
  const [thickness, setThickness] = useState(6);
  const [process, setProcess] = useState<Process>('Standard');
  const [width, setWidth] = useState(1000);
  const [height, setHeight] = useState(1000);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (width <= 0 || height <= 0 || quantity <= 0) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          glassType,
          thickness,
          process,
          widthMm: width,
          heightMm: height,
          quantity,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to generate quote');
      }

      const json = await res.json();
      setResult(json.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to generate quote. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;

    const text = `
GLASS121 — QUOTATION
=====================
Date: ${new Date().toLocaleDateString('en-US')}

Glass Type:  ${result.glassType}
Thickness:   ${result.thickness}mm
Process:     ${result.process}
Dimensions:  ${result.dimensions.widthMm}mm × ${result.dimensions.heightMm}mm
Quantity:    ${result.quantity} panel${result.quantity > 1 ? 's' : ''}

Area per panel: ${result.areaSqft} sqft
Unit price:     $${result.unitPricePerSqft}/sqft

BREAKDOWN:
Subtotal:    $${result.subtotal}
Tax (${result.taxRate}):    $${result.tax}
─────────────────────
TOTAL:       $${result.total} ${result.currency}

---
This is an estimated quotation. Final pricing may vary.
Contact: info@glass121.com
    `.trim();

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Glass121_Quote_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
      <div className="glass-card" style={{ padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
            }}
          >
            🧮
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>Configure Your Glass</h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Select specs to get an instant price estimate</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <InputField label="Glass Type">
            <select
              className="glass-input"
              value={glassType}
              onChange={(e) => setGlassType(e.target.value as GlassType)}
              style={{ cursor: 'pointer' }}
            >
              {glassTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </InputField>

          <InputField label="Thickness">
            <select
              className="glass-input"
              value={thickness}
              onChange={(e) => setThickness(Number(e.target.value))}
              style={{ cursor: 'pointer' }}
            >
              {thicknessOptions.map((t) => (
                <option key={t} value={t}>{t}mm</option>
              ))}
            </select>
          </InputField>

          <InputField label="Process">
            <select
              className="glass-input"
              value={process}
              onChange={(e) => setProcess(e.target.value as Process)}
              style={{ cursor: 'pointer' }}
            >
              {processOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </InputField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginTop: 16 }}>
          <InputField label="Width (mm)">
            <input
              className="glass-input"
              type="number"
              min={1}
              value={width}
              onChange={(e) => setWidth(Math.max(0, Number(e.target.value)))}
            />
          </InputField>

          <InputField label="Height (mm)">
            <input
              className="glass-input"
              type="number"
              min={1}
              value={height}
              onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))}
            />
          </InputField>

          <InputField label="Quantity (panels)">
            <input
              className="glass-input"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            />
          </InputField>
        </div>

        <button
          onClick={handleGenerate}
          className="btn-primary"
          disabled={loading}
          style={{
            width: '100%',
            marginTop: 24,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '⏳ Calculating...' : '📄 Generate Quote →'}
        </button>

        {error && (
          <div
            className="glass-surface"
            style={{ padding: 14, marginTop: 16, color: '#f87171', fontSize: '0.9rem' }}
          >
            ⚠️ {error}
          </div>
        )}
      </div>

      {result && (
        <div className="glass-card animate-fade-in-up" style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f1f5f9' }}>
              Quote Summary
            </h3>
            <button onClick={handleDownload} className="btn-secondary">
              ⬇ Download
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 12,
              marginBottom: 28,
            }}
          >
            {[
              { label: 'Glass Type', value: result.glassType },
              { label: 'Thickness', value: `${result.thickness}mm` },
              { label: 'Process', value: result.process },
              { label: 'Dimensions', value: `${result.dimensions.widthMm}×${result.dimensions.heightMm}mm` },
              { label: 'Quantity', value: `${result.quantity} panel${result.quantity > 1 ? 's' : ''}` },
              { label: 'Area/panel', value: `${result.areaSqft} sqft` },
            ].map((item) => (
              <div key={item.label} className="glass-surface" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 4 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#e2e8f0' }}>{item.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>
              Price Breakdown
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>Unit price</span>
                <span>${result.unitPricePerSqft}/sqft</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Subtotal ({result.areaSqft} sqft × {result.quantity})</span>
                <span>${result.subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>Tax ({result.taxRate})</span>
                <span>${result.tax}</span>
              </div>

              <div style={{ borderTop: '1px solid rgba(14, 165, 233, 0.2)', margin: '4px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>Total</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#38bdf8' }}>
                  ${result.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {result.currency}
                </span>
              </div>
            </div>
          </div>

          <div
            className="glass-surface"
            style={{ padding: 14, fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}
          >
            ⚡ This is an estimated quotation based on standard market rates. Final pricing may vary based on vendor, order volume, and customization requirements.
          </div>
        </div>
      )}
    </div>
  );
}

function InputField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </label>
      {children}
    </div>
  );
}
