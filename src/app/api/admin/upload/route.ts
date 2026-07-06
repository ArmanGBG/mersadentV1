import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const productId = formData.get('productId') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'فایل ارسال نشده است' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'فرمت فایل پشتیبانی نمی‌شود' }, { status: 400 });
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'حجم فایل نباید بیشتر از ۵ مگابایت باشد' }, { status: 400 });
    }

    const pid = productId || 'temp';
    const dir = path.join(process.cwd(), 'public', 'uploads', 'products', pid);

    await mkdir(dir, { recursive: true });

    const timestamp = Date.now();
    const ext = path.extname(file.name) || '.png';
    const filename = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filepath = path.join(dir, filename);
    const url = `/uploads/products/${pid}/${filename}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filepath, buffer);

    // Determine the next order value
    let nextOrder = 0;
    if (productId) {
      const maxOrder = await db.productImage.findFirst({
        where: { productId: parseInt(productId) },
        orderBy: { order: 'desc' },
        select: { order: true },
      });
      nextOrder = (maxOrder?.order ?? -1) + 1;
    }

    // Create DB record (only if productId is provided and valid)
    let imageRecord = null;
    if (productId && !isNaN(parseInt(productId))) {
      imageRecord = await db.productImage.create({
        data: {
          productId: parseInt(productId),
          url,
          alt: file.name,
          order: nextOrder,
        },
      });
    }

    return NextResponse.json({
      success: true,
      image: imageRecord || { url, alt: file.name, order: nextOrder },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'خطا در آپلود فایل' }, { status: 500 });
  }
}