'use client';

import { useState, useMemo } from 'react';
import { glassTypes, thicknessOptions, processOptions } from '@/data/products';
import type { GlassType, Process } from '@/data/products';

const basePrices: Record<GlassType, number> = {
  Float: 45,
  Tempered: 85,
  Laminated: 120,
  Tinted: 65,
  'Low-E': 140,
  Frosted: 55,
};

const thicknessFactors: Record<number, number> = {
  3: 1.0,
  4: 1.15,
  5: 1.3,
  6: 1.5,
  8: 1.85,
  10: 2.2,
  12: 2.6,
};

const processMultipliers: Record<Process, number> = {
  Standard: 1.0,
  Tempered: 1.4,
  Laminated: 1.6,
  'Tempered+Laminated': 2.0,
};

interface QuoteData {
  glassType: GlassType;
  thickness: number;
  process: Process;
  width: number;
  height: number;
  quantity: number;
}

export default function QuoteGenerator() {
  const [formData, setFormData] = useState<QuoteData>({
    glassType: 'Float',
    thickness: 6,
    process: 'Standard',
    width: 1000,
    height: 1000,
    quantity: 1,
  });

  const [showQuote, setShowQuote] = useState(false);

  const quote = useMemo(() => {
    const areaSqmm = formData.width * formData.height;
    const areaSqft = areaSqmm / 92903.04;

    const base = basePrices[formData.glassType];
    const thickFactor = thicknessFactors[formData.thickness] || 1.0;
    const procMult = processMultipliers[formData.process] || 1.0;

    const unitPricePerSqft = base * thickFactor * procMult;
    const subtotal = unitPricePerSqft * areaSqft * formData.quantity;
    const gst = subtotal * 0.18;
    const total = subtotal + gst;

    return {
      areaSqft: areaSqft.toFixed(2),
      unitPricePerSqft: unitPricePerSqft.toFixed(2),
      subtotal: subtotal.toFixed(2),
      gst: gst.toFixed(2),
      total: total.toFixed(2),
      base,
      thickFactor,
      procMult,
    };
  }, [formData]);

  const handleGenerate = () => {
    if (formData.width > 0 && formData.height > 0 && formData.quantity > 0) {
      setShowQuote(true);
    }
  };

  const handleDownload = () => {
    const text = `
GLASS121 — QUOTATION
=====================
Date: ${new Date().toLocaleDateString('en-IN')}

Glass Type: ${formData.glassType}
Thickness: ${formData.thickness}mm
Process: ${formData.process}
Dimensions: ${formData.width}mm × ${formData.height}mm
Quantity: ${formData.quantity} panels

Area per panel: ${quote.areaSqft} sqft
Unit price: ₹${quote.unitPricePerSqft}/sqft

BREAKDOWN:
Base price (${formData.glassType}): ₹${quote.base}/sqft
Thickness factor (${formData.thickness}mm): ×${quote.thickFactor}
Process multiplier (${formData.process}): ×${quote.procMult}

Subtotal: ₹${quote.subtotal}
GST (18%): ₹${quote.gst}
GRAND TOTAL: ₹${quote.total}

---
This is an estimated quotation. Final pricing may vary.
Contact: info@glass121.com | +91 98765 43210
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
              value={formData.glassType}
              onChange={(e) => setFormData({ ...formData, glassType: e.target.value as GlassType })}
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
              value={formData.thickness}
              onChange={(e) => setFormData({ ...formData, thickness: Number(e.target.value) })}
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
              value={formData.process}
              onChange={(e) => setFormData({ ...formData, process: e.target.value as Process })}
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
              value={formData.width}
              onChange={(e) => setFormData({ ...formData, width: Math.max(0, Number(e.target.value)) })}
            />
          </InputField>

          <InputField label="Height (mm)">
            <input
              className="glass-input"
              type="number"
              min={1}
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: Math.max(0, Number(e.target.value)) })}
            />
          </InputField>

          <InputField label="Quantity (panels)">
            <input
              className="glass-input"
              type="number"
              min={1}
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Math.max(1, Number(e.target.value)) })}
            />
          </InputField>
        </div>

        <div
          className="glass-surface"
          style={{ padding: 16, marginTop: 20, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}
        >
          <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Estimated Total</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#38bdf8' }}>
              ₹{Number(quote.total).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
            <span style={{ fontSize: '0.85rem', color: '#64748b', marginLeft: 4 }}>incl. GST</span>
          </div>
        </div>

        <button onClick={handleGenerate} className="btn-primary" style={{ width: '100%' }}>
          📄 Generate Detailed Quote →
        </button>
      </div>

      {showQuote && (
        <div
          className="glass-card animate-fade-in-up"
          style={{ padding: 32 }}
        >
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
              { label: 'Glass Type', value: formData.glassType },
              { label: 'Thickness', value: `${formData.thickness}mm` },
              { label: 'Process', value: formData.process },
              { label: 'Dimensions', value: `${formData.width}×${formData.height}mm` },
              { label: 'Quantity', value: `${formData.quantity} panel${formData.quantity > 1 ? 's' : ''}` },
              { label: 'Area/panel', value: `${quote.areaSqft} sqft` },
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
                <span>Base price ({formData.glassType})</span>
                <span>₹{quote.base}/sqft</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>Thickness factor ({formData.thickness}mm)</span>
                <span>×{quote.thickFactor}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>Process multiplier ({formData.process})</span>
                <span>×{quote.procMult}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Unit price per sqft</span>
                <span>₹{quote.unitPricePerSqft}</span>
              </div>

              <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.1)', margin: '4px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>Area × Quantity ({quote.areaSqft} sqft × {formData.quantity})</span>
                <span />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e2e8f0', fontSize: '0.9rem' }}>
                <span>Subtotal</span>
                <span>₹{Number(quote.subtotal).toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.9rem' }}>
                <span>GST (18%)</span>
                <span>₹{Number(quote.gst).toLocaleString('en-IN')}</span>
              </div>

              <div style={{ borderTop: '1px solid rgba(14, 165, 233, 0.2)', margin: '4px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>Grand Total</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#38bdf8' }}>
                  ₹{Number(quote.total).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          </div>

          <div
            className="glass-surface"
            style={{
              padding: 14,
              fontSize: '0.8rem',
              color: '#64748b',
              lineHeight: 1.6,
              borderColor: 'rgba(245, 158, 11, 0.15)',
            }}
          >
            ⚡ This is an estimated quotation based on standard market rates. Final pricing may vary based on vendor, order volume, and customization requirements. Contact us for a formal quotation.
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
