import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/bookings/[id] - Get a single booking
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const booking = await db.booking.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            nationality: true,
          },
        },
        package: {
          include: {
            makkahHotel: true,
            madinahHotel: true,
          },
        },
        travelers: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    const formattedBooking = {
      ...booking,
      package: {
        ...booking.package,
        images: JSON.parse(booking.package.images),
        itinerary: JSON.parse(booking.package.itinerary),
        inclusions: JSON.parse(booking.package.inclusions),
        exclusions: booking.package.exclusions ? JSON.parse(booking.package.exclusions) : [],
        makkahHotel: booking.package.makkahHotel ? {
          ...booking.package.makkahHotel,
          amenities: JSON.parse(booking.package.makkahHotel.amenities),
          images: booking.package.makkahHotel.images ? JSON.parse(booking.package.makkahHotel.images) : [],
        } : null,
        madinahHotel: booking.package.madinahHotel ? {
          ...booking.package.madinahHotel,
          amenities: JSON.parse(booking.package.madinahHotel.amenities),
          images: booking.package.madinahHotel.images ? JSON.parse(booking.package.madinahHotel.images) : [],
        } : null,
      },
    };

    return NextResponse.json(formattedBooking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      { error: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

// PUT /api/bookings/[id] - Update a booking (admin only or user updating own booking)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updateData: Record<string, unknown> = {};
    
    if (body.status !== undefined) updateData.status = body.status;
    if (body.paymentStatus !== undefined) updateData.paymentStatus = body.paymentStatus;
    if (body.paidAmount !== undefined) updateData.paidAmount = body.paidAmount;
    if (body.roomType !== undefined) updateData.roomType = body.roomType;
    if (body.roomCount !== undefined) updateData.roomCount = body.roomCount;
    if (body.specialRequests !== undefined) updateData.specialRequests = body.specialRequests;
    if (body.contactPhone !== undefined) updateData.contactPhone = body.contactPhone;
    if (body.contactEmail !== undefined) updateData.contactEmail = body.contactEmail;

    const updatedBooking = await db.booking.update({
      where: { id },
      data: updateData,
      include: {
        package: true,
        travelers: true,
      },
    });

    return NextResponse.json({
      ...updatedBooking,
      package: {
        ...updatedBooking.package,
        images: JSON.parse(updatedBooking.package.images),
      },
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

// DELETE /api/bookings/[id] - Cancel a booking
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const booking = await db.booking.findUnique({
      where: { id },
      include: { travelers: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Update booking status to cancelled and release seats
    await db.$transaction(async (tx) => {
      await tx.booking.update({
        where: { id },
        data: { status: 'CANCELLED' },
      });

      // Release seats
      const pkg = await tx.package.findUnique({
        where: { id: booking.packageId },
      });

      if (pkg) {
        await tx.package.update({
          where: { id: booking.packageId },
          data: {
            bookedSeats: Math.max(0, pkg.bookedSeats - booking.travelers.length),
          },
        });
      }
    });

    return NextResponse.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    return NextResponse.json(
      { error: 'Failed to cancel booking' },
      { status: 500 }
    );
  }
}
