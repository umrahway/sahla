import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/packages/[id] - Get a single package
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const pkg = await db.package.findUnique({
      where: { id },
      include: {
        makkahHotel: true,
        madinahHotel: true,
        reviews: {
          where: { isApproved: true },
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!pkg) {
      return NextResponse.json(
        { error: 'Package not found' },
        { status: 404 }
      );
    }

    // Calculate average rating
    const avgRating = pkg.reviews.length > 0
      ? pkg.reviews.reduce((sum, r) => sum + r.rating, 0) / pkg.reviews.length
      : 0;

    const packageWithDetails = {
      ...pkg,
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: pkg.reviews.length,
      images: JSON.parse(pkg.images),
      itinerary: JSON.parse(pkg.itinerary),
      inclusions: JSON.parse(pkg.inclusions),
      exclusions: pkg.exclusions ? JSON.parse(pkg.exclusions) : [],
      makkahHotel: pkg.makkahHotel ? {
        ...pkg.makkahHotel,
        amenities: JSON.parse(pkg.makkahHotel.amenities),
        images: pkg.makkahHotel.images ? JSON.parse(pkg.makkahHotel.images) : [],
      } : null,
      madinahHotel: pkg.madinahHotel ? {
        ...pkg.madinahHotel,
        amenities: JSON.parse(pkg.madinahHotel.amenities),
        images: pkg.madinahHotel.images ? JSON.parse(pkg.madinahHotel.images) : [],
      } : null,
    };

    return NextResponse.json(packageWithDetails);
  } catch (error) {
    console.error('Error fetching package:', error);
    return NextResponse.json(
      { error: 'Failed to fetch package' },
      { status: 500 }
    );
  }
}

// PUT /api/packages/[id] - Update a package (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updateData: Record<string, unknown> = {};
    
    if (body.name !== undefined) updateData.name = body.name;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.duration !== undefined) updateData.duration = body.duration;
    if (body.price !== undefined) updateData.price = body.price;
    if (body.currency !== undefined) updateData.currency = body.currency;
    if (body.availableSeats !== undefined) updateData.availableSeats = body.availableSeats;
    if (body.bookedSeats !== undefined) updateData.bookedSeats = body.bookedSeats;
    if (body.startDate !== undefined) updateData.startDate = new Date(body.startDate);
    if (body.endDate !== undefined) updateData.endDate = new Date(body.endDate);
    if (body.images !== undefined) updateData.images = JSON.stringify(body.images);
    if (body.itinerary !== undefined) updateData.itinerary = JSON.stringify(body.itinerary);
    if (body.inclusions !== undefined) updateData.inclusions = JSON.stringify(body.inclusions);
    if (body.exclusions !== undefined) updateData.exclusions = body.exclusions ? JSON.stringify(body.exclusions) : null;
    if (body.makkahHotelId !== undefined) updateData.makkahHotelId = body.makkahHotelId;
    if (body.madinahHotelId !== undefined) updateData.madinahHotelId = body.madinahHotelId;
    if (body.isActive !== undefined) updateData.isActive = body.isActive;
    if (body.featured !== undefined) updateData.featured = body.featured;

    const updatedPackage = await db.package.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updatedPackage);
  } catch (error) {
    console.error('Error updating package:', error);
    return NextResponse.json(
      { error: 'Failed to update package' },
      { status: 500 }
    );
  }
}

// DELETE /api/packages/[id] - Delete a package (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await db.package.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Package deleted successfully' });
  } catch (error) {
    console.error('Error deleting package:', error);
    return NextResponse.json(
      { error: 'Failed to delete package' },
      { status: 500 }
    );
  }
}
