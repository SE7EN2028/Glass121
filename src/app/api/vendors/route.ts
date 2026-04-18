import { NextResponse } from 'next/server';
import { vendors } from '@/data/vendors';

export async function GET() {
  return NextResponse.json({ data: vendors });
}
