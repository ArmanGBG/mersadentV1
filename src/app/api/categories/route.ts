import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const categories = await db.category.findMany({
    include: {
      children: true,
      _count: { select: { products: true } },
    },
    orderBy: { order: 'asc' },
  });

  // Build tree structure
  const tree = categories
    .filter((c) => !c.parentId)
    .map((parent) => ({
      ...parent,
      children: categories
        .filter((c) => c.parentId === parent.id)
        .map((child) => ({
          ...child,
          children: [],
          productCount: child._count.products,
        })),
      productCount: parent._count.products,
    }));

  return NextResponse.json(tree);
}