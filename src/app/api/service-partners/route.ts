import { NextResponse } from 'next/server';
import { servicePartners } from '@/data/servicePartners';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const specialty = searchParams.get('specialty');

  let partners = [...servicePartners];

  if (specialty) {
    partners = partners.filter((p) => p.specialty.toLowerCase().includes(specialty.toLowerCase()));
  }

  return NextResponse.json({ data: partners });
}
