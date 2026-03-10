import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/packages - List all packages for admin
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const active = searchParams.get('active');
    const featured = searchParams.get('featured');

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role === 'CUSTOMER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const where: Record<string, unknown> = {};

    if (active !== null && active !== 'all') {
      where.isActive = active === 'true';
    }

    if (featured !== null && featured !== 'all') {
      where.featured = featured === 'true';
    }

    const packages = await db.package.findMany({
      where,
      include: {
        makkahHotel: {
          select: { id: true, name: true, city: true, rating: true },
        },
        madinahHotel: {
          select: { id: true, name: true, city: true, rating: true },
        },
        _count: {
          select: { bookings: true, reviews: true },
        },
      },
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json(
      packages.map((pkg) => ({
        ...pkg,
        images: JSON.parse(pkg.images),
        itinerary: JSON.parse(pkg.itinerary),
        inclusions: JSON.parse(pkg.inclusions),
        exclusions: pkg.exclusions ? JSON.parse(pkg.exclusions) : [],
        bookingCount: pkg._count.bookings,
        reviewCount: pkg._count.reviews,
      }))
    );
  } catch (error) {
    console.error('Error fetching packages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

// POST /api/admin/packages - Create new package
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, packageData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    const newPackage = await db.package.create({
      data: {
        name: packageData.name,
        description: packageData.description,
        duration: packageData.duration,
        price: packageData.price,
        currency: packageData.currency || 'MUR',
        availableSeats: packageData.availableSeats,
        bookedSeats: packageData.bookedSeats || 0,
        startDate: new Date(packageData.startDate),
        endDate: new Date(packageData.endDate),
        images: JSON.stringify(packageData.images || []),
        itinerary: JSON.stringify(packageData.itinerary || []),
        inclusions: JSON.stringify(packageData.inclusions || []),
        exclusions: packageData.exclusions ? JSON.stringify(packageData.exclusions) : null,
        makkahHotelId: packageData.makkahHotelId || null,
        madinahHotelId: packageData.madinahHotelId || null,
        isActive: packageData.isActive ?? true,
        featured: packageData.featured ?? false,
      },
      include: {
        makkahHotel: true,
        madinahHotel: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'CREATE',
        entity: 'Package',
        entityId: newPackage.id,
        details: JSON.stringify({ name: newPackage.name }),
      },
    });

    return NextResponse.json({
      ...newPackage,
      images: JSON.parse(newPackage.images),
      itinerary: JSON.parse(newPackage.itinerary),
      inclusions: JSON.parse(newPackage.inclusions),
      exclusions: newPackage.exclusions ? JSON.parse(newPackage.exclusions) : [],
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating package:', error);
    return NextResponse.json(
      { error: 'Failed to create package' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/packages - Update package
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, packageId, packageData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    const updatedPackage = await db.package.update({
      where: { id: packageId },
      data: {
        name: packageData.name,
        description: packageData.description,
        duration: packageData.duration,
        price: packageData.price,
        currency: packageData.currency,
        availableSeats: packageData.availableSeats,
        startDate: new Date(packageData.startDate),
        endDate: new Date(packageData.endDate),
        images: JSON.stringify(packageData.images || []),
        itinerary: JSON.stringify(packageData.itinerary || []),
        inclusions: JSON.stringify(packageData.inclusions || []),
        exclusions: packageData.exclusions ? JSON.stringify(packageData.exclusions) : null,
        makkahHotelId: packageData.makkahHotelId || null,
        madinahHotelId: packageData.madinahHotelId || null,
        isActive: packageData.isActive,
        featured: packageData.featured,
      },
      include: {
        makkahHotel: true,
        madinahHotel: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'Package',
        entityId: packageId,
        details: JSON.stringify({ name: updatedPackage.name }),
      },
    });

    return NextResponse.json({
      ...updatedPackage,
      images: JSON.parse(updatedPackage.images),
      itinerary: JSON.parse(updatedPackage.itinerary),
      inclusions: JSON.parse(updatedPackage.inclusions),
      exclusions: updatedPackage.exclusions ? JSON.parse(updatedPackage.exclusions) : [],
    });
  } catch (error) {
    console.error('Error updating package:', error);
    return NextResponse.json(
      { error: 'Failed to update package' },
      { status: 500 }
    );
  }
}

// PATCH /api/admin/packages - Partial update (for toggle active, featured, etc.)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, packageId, packageData } = body;

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Build update data with only provided fields
    const updateData: Record<string, unknown> = {};
    
    if (packageData.isActive !== undefined) updateData.isActive = packageData.isActive;
    if (packageData.featured !== undefined) updateData.featured = packageData.featured;
    if (packageData.name !== undefined) updateData.name = packageData.name;
    if (packageData.description !== undefined) updateData.description = packageData.description;
    if (packageData.price !== undefined) updateData.price = packageData.price;
    if (packageData.availableSeats !== undefined) updateData.availableSeats = packageData.availableSeats;

    const updatedPackage = await db.package.update({
      where: { id: packageId },
      data: updateData,
      include: {
        makkahHotel: true,
        madinahHotel: true,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'Package',
        entityId: packageId,
        details: JSON.stringify({ updated: Object.keys(updateData) }),
      },
    });

    return NextResponse.json({
      ...updatedPackage,
      images: JSON.parse(updatedPackage.images),
      itinerary: JSON.parse(updatedPackage.itinerary),
      inclusions: JSON.parse(updatedPackage.inclusions),
      exclusions: updatedPackage.exclusions ? JSON.parse(updatedPackage.exclusions) : [],
      bookingCount: 0,
    });
  } catch (error) {
    console.error('Error updating package:', error);
    return NextResponse.json(
      { error: 'Failed to update package' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/packages - Delete package
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const packageId = searchParams.get('packageId');

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin only' }, { status: 403 });
    }

    // Check if package has bookings
    const bookingsCount = await db.booking.count({
      where: { packageId: packageId || '' },
    });

    if (bookingsCount > 0) {
      // Soft delete - just deactivate
      await db.package.update({
        where: { id: packageId || '' },
        data: { isActive: false },
      });
    } else {
      // Hard delete
      await db.package.delete({
        where: { id: packageId || '' },
      });
    }

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'DELETE',
        entity: 'Package',
        entityId: packageId,
      },
    });

    return NextResponse.json({ success: true, softDelete: bookingsCount > 0 });
  } catch (error) {
    console.error('Error deleting package:', error);
    return NextResponse.json(
      { error: 'Failed to delete package' },
      { status: 500 }
    );
  }
}
