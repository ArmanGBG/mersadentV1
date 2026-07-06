import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get('categoryId');

  const where: Record<string, unknown> = {};
  if (categoryId) {
    where.products = { some: { categoryId: parseInt(categoryId) } };
  }

  const brands = await db.brand.findMany({
    where,
    include: { _count: { select: { products: true } } },
    orderBy: { name: 'asc' },
  });
  return NextResponse.json(brands);
}