import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/auth/validate - Validate stored user session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json({ valid: false, error: 'No user ID provided' }, { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        nationality: true,
        role: true,
        isActive: true,
        isBanned: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ valid: false, error: 'User not found' }, { status: 404 });
    }

    if (!user.isActive || user.isBanned) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Account is inactive or banned',
        user: {
          id: user.id,
          email: user.email,
          isActive: user.isActive,
          isBanned: user.isBanned,
        }
      }, { status: 403 });
    }

    return NextResponse.json({ valid: true, user });
  } catch (error) {
    console.error('Validation error:', error);
    return NextResponse.json(
      { valid: false, error: 'Failed to validate session' },
      { status: 500 }
    );
  }
}
