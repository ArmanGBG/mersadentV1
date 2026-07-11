import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const products = await db.product.findMany({
    where: { featured: true, images: { some: {} } },
    include: {
      brand: true,
      category: true,
      images: {
        select: { id: true, url: true, alt: true, order: true },
        orderBy: { order: 'asc' },
        take: 1,
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });
  return NextResponse.json(products);
}