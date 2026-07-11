import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { signUserToken } from '@/lib/user-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, code } = body;

    if (!phone || !code) {
      return NextResponse.json({ success: false, error: 'شماره موبایل و کد تأیید الزامی است' }, { status: 400 });
    }

    // Find the latest unverified OTP for this phone that hasn't expired
    const otpRecord = await db.oTP.findFirst({
      where: {
        phone,
        verifiedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otpRecord) {
      return NextResponse.json({ success: false, error: 'کد تأیید منقضی شده یا یافت نشد' }, { status: 401 });
    }

    if (otpRecord.code !== code) {
      return NextResponse.json({ success: false, error: 'کد تأیید نادرست است' }, { status: 401 });
    }

    // Mark OTP as verified
    await db.oTP.update({
      where: { id: otpRecord.id },
      data: { verifiedAt: new Date() },
    });

    // Find or create user by phone
    let user = await db.user.findUnique({
      where: { phone },
    });

    if (!user) {
      // Check if phone is already taken by a Google user
      // (shouldn't happen since phone is unique, but handle gracefully)
      user = await db.user.create({
        data: { phone },
      });
    }

    // Generate session token
    const token = signUserToken(user.id);

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json({ success: false, error: 'خطای سرور' }, { status: 500 });
  }
}