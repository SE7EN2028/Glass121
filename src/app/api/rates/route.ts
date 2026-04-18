import { NextResponse } from 'next/server';
import { dailyRates } from '@/data/dailyRates';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const glassType = searchParams.get('glassType');
  const thickness = searchParams.get('thickness');

  let rates = [...dailyRates];

  if (glassType) {
    rates = rates.filter((r) => r.glassType.toLowerCase().includes(glassType.toLowerCase()));
  }
  if (thickness) {
    rates = rates.filter((r) => r.thickness === parseInt(thickness, 10));
  }

  return NextResponse.json({
    data: rates,
    lastUpdated: new Date().toISOString(),
  });
}
