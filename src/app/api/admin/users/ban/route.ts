import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/admin/users/ban - Ban or unban a user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, userId, isBanned, banReason } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Prevent banning yourself
    if (adminId === userId) {
      return NextResponse.json(
        { error: 'Cannot ban your own account' },
        { status: 400 }
      );
    }

    // Update user ban status
    const updatedUser = await db.user.update({
      where: { id: userId },
      data: {
        isBanned,
        bannedAt: isBanned ? new Date() : null,
        banReason: isBanned ? banReason : null,
        isActive: isBanned ? false : true, // Deactivate when banned
      },
      select: {
        id: true,
        email: true,
        name: true,
        isBanned: true,
        bannedAt: true,
        banReason: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: isBanned ? 'BAN' : 'UNBAN',
        entity: 'User',
        entityId: userId,
        details: JSON.stringify({
          userEmail: updatedUser.email,
          banReason: isBanned ? banReason : null,
        }),
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Error updating ban status:', error);
    return NextResponse.json(
      { error: 'Failed to update ban status' },
      { status: 500 }
    );
  }
}
