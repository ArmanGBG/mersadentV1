import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { verifyAdminToken, unauthorizedResponse } from '@/lib/admin-auth';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MAX_SIZE = 2 * 1024 * 1024; // 2MB

export async function POST(request: NextRequest) {
  const payload = await verifyAdminToken(request);
  if (!payload) return unauthorizedResponse();

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const brandId = formData.get('brandId') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'فایل ارسال نشده است' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'فرمت فایل پشتیبانی نمی‌شود' }, { status: 400 });
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'حجم فایل نباید بیشتر از ۲ مگابایت باشد' }, { status: 400 });
    }

    const dir = path.join(process.cwd(), 'public', 'uploads', 'brands');
    await mkdir(dir, { recursive: true });

    const ext = path.extname(file.name) || '.png';
    const filename = `brand-${brandId || 'new'}-${Date.now()}${ext}`;
    const filepath = path.join(dir, filename);
    const url = `/uploads/brands/${filename}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filepath, buffer);

    // Update brand record if brandId provided
    if (brandId && !isNaN(parseInt(brandId))) {
      await db.brand.update({
        where: { id: parseInt(brandId) },
        data: { logo: url },
      });
    }

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error('Brand logo upload error:', error);
    return NextResponse.json({ error: 'خطا در آپلود لوگو' }, { status: 500 });
  }
}