import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id: parseInt(id) },
    include: {
      brand: true,
      category: { include: { parent: true } },
    },
  });

  if (!product) {
    return NextResponse.json({ error: 'محصول یافت نشد' }, { status: 404 });
  }

  // Get similar products (same category, different id)
  const similar = await db.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
    },
    include: { brand: true },
    take: 8,
    orderBy: { featured: 'desc' },
  });

  return NextResponse.json({ product, similar });
}