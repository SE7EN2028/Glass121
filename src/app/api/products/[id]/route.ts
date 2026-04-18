import { NextResponse } from 'next/server';
import { glassProducts } from '@/data/products';

export async function GET(
  _request: Request,
  ctx: RouteContext<'/api/products/[id]'>
) {
  const { id } = await ctx.params;
  const product = glassProducts.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({ data: product });
}
