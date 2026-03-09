import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/hotels - List all hotels
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const city = searchParams.get('city');

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role === 'CUSTOMER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const where: Record<string, unknown> = {};

    if (city && city !== 'all') {
      where.city = city;
    }

    const hotels = await db.hotel.findMany({
      where,
      include: {
        _count: {
          select: {
            makkahPackages: true,
            madinahPackages: true,
          },
        },
      },
      orderBy: [{ rating: 'desc' }, { name: 'asc' }],
    });

    return NextResponse.json(
      hotels.map((hotel) => ({
        ...hotel,
        amenities: JSON.parse(hotel.amenities),
        images: hotel.images ? JSON.parse(hotel.images) : [],
        packageCount: hotel._count.makkahPackages + hotel._count.madinahPackages,
      }))
    );
  } catch (error) {
    console.error('Error fetching hotels:', error);
    return NextResponse.json(
      { error: 'Failed to fetch hotels' },
      { status: 500 }
    );
  }
}

// POST /api/admin/hotels - Create new hotel
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, hotelData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    const newHotel = await db.hotel.create({
      data: {
        name: hotelData.name,
        city: hotelData.city,
        rating: hotelData.rating,
        distanceToHaram: hotelData.distanceToHaram || null,
        amenities: JSON.stringify(hotelData.amenities || []),
        description: hotelData.description || null,
        images: hotelData.images ? JSON.stringify(hotelData.images) : null,
        isActive: hotelData.isActive ?? true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'CREATE',
        entity: 'Hotel',
        entityId: newHotel.id,
        details: JSON.stringify({ name: newHotel.name, city: newHotel.city }),
      },
    });

    return NextResponse.json({
      ...newHotel,
      amenities: JSON.parse(newHotel.amenities),
      images: newHotel.images ? JSON.parse(newHotel.images) : [],
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating hotel:', error);
    return NextResponse.json(
      { error: 'Failed to create hotel' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/hotels - Update hotel
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, hotelId, hotelData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    const updatedHotel = await db.hotel.update({
      where: { id: hotelId },
      data: {
        name: hotelData.name,
        city: hotelData.city,
        rating: hotelData.rating,
        distanceToHaram: hotelData.distanceToHaram || null,
        amenities: JSON.stringify(hotelData.amenities || []),
        description: hotelData.description || null,
        images: hotelData.images ? JSON.stringify(hotelData.images) : null,
        isActive: hotelData.isActive,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'Hotel',
        entityId: hotelId,
        details: JSON.stringify({ name: updatedHotel.name }),
      },
    });

    return NextResponse.json({
      ...updatedHotel,
      amenities: JSON.parse(updatedHotel.amenities),
      images: updatedHotel.images ? JSON.parse(updatedHotel.images) : [],
    });
  } catch (error) {
    console.error('Error updating hotel:', error);
    return NextResponse.json(
      { error: 'Failed to update hotel' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/hotels - Delete hotel
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const hotelId = searchParams.get('hotelId');

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Check if hotel is used by packages
    const packagesCount = await db.package.count({
      where: {
        OR: [
          { makkahHotelId: hotelId || '' },
          { madinahHotelId: hotelId || '' },
        ],
      },
    });

    if (packagesCount > 0) {
      return NextResponse.json(
        { error: 'Cannot delete hotel that is used by packages' },
        { status: 400 }
      );
    }

    await db.hotel.delete({
      where: { id: hotelId || '' },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'DELETE',
        entity: 'Hotel',
        entityId: hotelId,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting hotel:', error);
    return NextResponse.json(
      { error: 'Failed to delete hotel' },
      { status: 500 }
    );
  }
}
