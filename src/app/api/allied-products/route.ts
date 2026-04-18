import { NextResponse } from 'next/server';
import { alliedProducts } from '@/data/alliedProducts';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  let products = [...alliedProducts];

  if (category) {
    products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  return NextResponse.json({ data: products });
}
