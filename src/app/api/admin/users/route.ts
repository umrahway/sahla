import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

// GET /api/admin/users - List all users with filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const role = searchParams.get('role');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    console.log('[API] Fetching users with adminId:', adminId, 'role filter:', role);

    // Verify admin access
    if (!adminId) {
      console.log('[API] Error: Admin ID is required');
      return NextResponse.json({ error: 'Admin ID is required' }, { status: 400 });
    }

    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true, isActive: true, isBanned: true },
    });

    console.log('[API] Admin user found:', admin);

    if (!admin) {
      console.log('[API] Error: Admin user not found');
      return NextResponse.json({ error: 'User not found. Please log in again.' }, { status: 401 });
    }

    if (!admin.isActive || admin.isBanned) {
      console.log('[API] Error: Account inactive or banned');
      return NextResponse.json({ error: 'Your account is inactive or banned' }, { status: 403 });
    }

    if (admin.role !== 'ADMIN' && admin.role !== 'MANAGER') {
      console.log('[API] Error: Unauthorized role:', admin.role);
      return NextResponse.json({ error: 'Unauthorized - Admin or Manager access required' }, { status: 403 });
    }

    const where: Record<string, unknown> = {};

    if (role && role !== 'all') {
      where.role = role;
    }

    // SQLite-compatible search (no mode option for SQLite)
    if (search && search.trim()) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { phone: { contains: search } },
      ];
    }

    console.log('[API] Querying users with where:', JSON.stringify(where));

    const [users, total] = await Promise.all([
      db.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          nationality: true,
          role: true,
          isActive: true,
          isBanned: true,
          bannedAt: true,
          banReason: true,
          lastLogin: true,
          createdAt: true,
          _count: {
            select: { bookings: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      db.user.count({ where }),
    ]);

    console.log('[API] Found', users.length, 'users out of', total);

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('[API] Error fetching users:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch users';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

// POST /api/admin/users - Create new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, userData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Check if email already exists
    const existingUser = await db.user.findUnique({
      where: { email: userData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already in use' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = await db.user.create({
      data: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        phone: userData.phone || null,
        nationality: userData.nationality || null,
        role: userData.role || 'CUSTOMER',
        isActive: userData.isActive ?? true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        nationality: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'CREATE',
        entity: 'User',
        entityId: newUser.id,
        details: JSON.stringify({ email: newUser.email, role: newUser.role }),
      },
    });

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/users - Update user
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, userId, userData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    const updateData: Record<string, unknown> = {
      name: userData.name,
      phone: userData.phone || null,
      nationality: userData.nationality || null,
      role: userData.role,
      isActive: userData.isActive,
    };

    if (userData.password) {
      updateData.password = await bcrypt.hash(userData.password, 10);
    }

    const updatedUser = await db.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        nationality: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'User',
        entityId: userId,
        details: JSON.stringify(userData),
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/users - Delete user
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const userId = searchParams.get('userId');

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Prevent deleting yourself
    if (adminId === userId) {
      return NextResponse.json(
        { error: 'Cannot delete your own account' },
        { status: 400 }
      );
    }

    await db.user.delete({
      where: { id: userId || '' },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'DELETE',
        entity: 'User',
        entityId: userId,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}
