import { NextResponse } from 'next/server';
import { glassProducts } from '@/data/products';
import type { GlassType, Process } from '@/data/products';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const type = searchParams.get('type') as GlassType | null;
  const thickness = searchParams.get('thickness');
  const process = searchParams.get('process') as Process | null;
  const application = searchParams.get('application');
  const availability = searchParams.get('availability');
  const search = searchParams.get('search');
  const sort = searchParams.get('sort') || 'name';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '20', 10);

  let products = [...glassProducts];

  if (type) products = products.filter((p) => p.type === type);
  if (thickness) products = products.filter((p) => p.thickness === parseInt(thickness, 10));
  if (process) products = products.filter((p) => p.process === process);
  if (application) products = products.filter((p) => p.applications.includes(application as never));
  if (availability) products = products.filter((p) => p.availability === availability);
  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
    );
  }

  switch (sort) {
    case 'price-asc': products.sort((a, b) => a.basePrice - b.basePrice); break;
    case 'price-desc': products.sort((a, b) => b.basePrice - a.basePrice); break;
    case 'thickness': products.sort((a, b) => a.thickness - b.thickness); break;
    default: products.sort((a, b) => a.name.localeCompare(b.name));
  }

  const total = products.length;
  const start = (page - 1) * limit;
  const paginated = products.slice(start, start + limit);

  return NextResponse.json({
    data: paginated,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  });
}
