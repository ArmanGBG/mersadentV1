import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const q = searchParams.get('q') || '';

    const where: Prisma.ProductWhereInput = {};
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { model: { contains: q } },
        { brand: { name: { contains: q } } },
        { category: { name: { contains: q } } },
      ];
    }

    const skip = (page - 1) * limit;

    const [products, total, stats] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: true,
          brand: true,
          _count: { select: { images: true } },
        },
        orderBy: { id: 'desc' },
        skip,
        take: limit,
      }),
      db.product.count({ where }),
      // Stats
      Promise.all([
        db.product.count(),
        db.product.count({
          where: { images: { some: {} } },
        }),
        db.productImage.count(),
      ]),
    ]);

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      stats: {
        totalProducts: stats[0],
        productsWithImages: stats[1],
        totalImages: stats[2],
      },
    });
  } catch (error) {
    console.error('Admin products list error:', error);
    return NextResponse.json({ error: 'خطا در دریافت محصولات' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, price, priceType, availability, specs, featured, model } = body;

    if (!id || !name) {
      return NextResponse.json({ error: 'نام محصول الزامی است' }, { status: 400 });
    }

    const updateData: Prisma.ProductUpdateInput = {
      name,
      model: model ?? null,
      price: price !== null && price !== undefined ? (price === '' ? null : parseInt(price)) : undefined,
      priceType: priceType || 'fixed',
      availability: availability || 'in_stock',
      specs: specs ?? null,
      featured: !!featured,
    };

    const product = await db.product.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: { category: true, brand: true },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error('Admin product update error:', error);
    return NextResponse.json({ error: 'خطا در بروزرسانی محصول' }, { status: 500 });
  }
}