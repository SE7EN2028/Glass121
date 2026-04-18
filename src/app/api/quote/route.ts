import { NextResponse } from 'next/server';
import type { GlassType, Process } from '@/data/products';

const basePrices: Record<GlassType, number> = {
  Float: 4.50,
  Tempered: 8.50,
  Laminated: 12.00,
  Tinted: 6.50,
  'Low-E': 14.00,
  Frosted: 5.50,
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

interface QuoteRequest {
  glassType: GlassType;
  thickness: number;
  process: Process;
  widthMm: number;
  heightMm: number;
  quantity: number;
}

export async function POST(request: Request) {
  try {
    const body: QuoteRequest = await request.json();
    const { glassType, thickness, process, widthMm, heightMm, quantity } = body;

    if (!glassType || !thickness || !process || !widthMm || !heightMm || !quantity) {
      return NextResponse.json(
        { error: 'Missing required fields: glassType, thickness, process, widthMm, heightMm, quantity' },
        { status: 400 }
      );
    }

    if (widthMm <= 0 || heightMm <= 0 || quantity <= 0) {
      return NextResponse.json(
        { error: 'widthMm, heightMm, and quantity must be positive numbers' },
        { status: 400 }
      );
    }

    const base = basePrices[glassType];
    const thickFactor = thicknessFactors[thickness];
    const procMult = processMultipliers[process];

    if (!base) return NextResponse.json({ error: 'Invalid glassType' }, { status: 400 });
    if (!thickFactor) return NextResponse.json({ error: 'Invalid thickness' }, { status: 400 });
    if (!procMult) return NextResponse.json({ error: 'Invalid process' }, { status: 400 });

    const areaSqft = (widthMm * heightMm) / 92903.04;
    const unitPricePerSqft = base * thickFactor * procMult;
    const subtotal = unitPricePerSqft * areaSqft * quantity;
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    return NextResponse.json({
      data: {
        glassType,
        thickness,
        process,
        dimensions: { widthMm, heightMm },
        quantity,
        areaSqft: parseFloat(areaSqft.toFixed(4)),
        unitPricePerSqft: parseFloat(unitPricePerSqft.toFixed(2)),
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        taxRate: '10%',
        total: parseFloat(total.toFixed(2)),
        currency: 'USD',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
