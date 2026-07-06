import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const products = await db.product.findMany({
    where: { featured: true },
    include: { brand: true, category: true },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });
  return NextResponse.json(products);
}