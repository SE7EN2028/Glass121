import { NextResponse } from 'next/server';
import { vendors } from '@/data/vendors';

export async function GET(
  _request: Request,
  ctx: RouteContext<'/api/vendors/[id]'>
) {
  const { id } = await ctx.params;
  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
  }

  return NextResponse.json({ data: vendor });
}
