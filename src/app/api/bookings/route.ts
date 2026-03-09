import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Generate a unique reference number
function generateReferenceNumber(): string {
  const prefix = 'SW';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

// GET /api/bookings - List all bookings or user's bookings
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const isAdmin = searchParams.get('isAdmin') === 'true';

    const where: Record<string, unknown> = {};
    
    if (!isAdmin && userId) {
      where.userId = userId;
    }

    const bookings = await db.booking.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        package: {
          select: {
            id: true,
            name: true,
            duration: true,
            price: true,
            currency: true,
            images: true,
            startDate: true,
            endDate: true,
          },
        },
        travelers: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const formattedBookings = bookings.map((booking) => ({
      ...booking,
      package: {
        ...booking.package,
        images: JSON.parse(booking.package.images),
      },
    }));

    return NextResponse.json(formattedBookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create a new booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, packageId, travelers, ...bookingData } = body;

    // Validate required fields
    if (!userId || !packageId || !travelers || !Array.isArray(travelers) || travelers.length === 0) {
      return NextResponse.json(
        { error: 'Missing required booking information' },
        { status: 400 }
      );
    }

    // Get package details to calculate total
    const pkg = await db.package.findUnique({
      where: { id: packageId },
    });

    if (!pkg) {
      return NextResponse.json(
        { error: 'Package not found. Please select a valid package.' },
        { status: 404 }
      );
    }

    // Check available seats
    const totalTravelers = travelers.length;
    if (pkg.bookedSeats + totalTravelers > pkg.availableSeats) {
      return NextResponse.json(
        { error: `Not enough available seats. Only ${pkg.availableSeats - pkg.bookedSeats} seats remaining.` },
        { status: 400 }
      );
    }

    const referenceNumber = generateReferenceNumber();
    const totalAmount = pkg.price * totalTravelers;

    // Validate traveler data
    for (const traveler of travelers) {
      if (!traveler.firstName || !traveler.lastName || !traveler.dateOfBirth || 
          !traveler.gender || !traveler.nationality || !traveler.passportNumber) {
        return NextResponse.json(
          { error: 'Please complete all traveler details' },
          { status: 400 }
        );
      }
    }

    // Create booking with travelers in a transaction
    const booking = await db.$transaction(async (tx) => {
      // Create booking
      const newBooking = await tx.booking.create({
        data: {
          referenceNumber,
          userId,
          packageId,
          status: 'PENDING',
          paymentStatus: 'UNPAID',
          totalAmount,
          paidAmount: 0,
          travelDate: new Date(bookingData.travelDate || pkg.startDate),
          returnDate: new Date(bookingData.returnDate || pkg.endDate),
          roomType: bookingData.roomType || 'double',
          roomCount: bookingData.roomCount || 1,
          specialRequests: bookingData.specialRequests || null,
          contactPhone: bookingData.contactPhone || '',
          contactEmail: bookingData.contactEmail || '',
          travelers: {
            create: travelers.map((t: Record<string, unknown>) => ({
              firstName: String(t.firstName),
              lastName: String(t.lastName),
              dateOfBirth: String(t.dateOfBirth),
              gender: String(t.gender),
              nationality: String(t.nationality),
              passportNumber: String(t.passportNumber),
              passportExpiry: t.passportExpiry ? String(t.passportExpiry) : undefined,
              relationship: t.relationship ? String(t.relationship) : undefined,
            })),
          },
        },
        include: {
          travelers: true,
          package: true,
        },
      });

      // Update booked seats
      await tx.package.update({
        where: { id: packageId },
        data: {
          bookedSeats: pkg.bookedSeats + totalTravelers,
        },
      });

      return newBooking;
    });

    return NextResponse.json({
      ...booking,
      package: {
        ...booking.package,
        images: JSON.parse(booking.package.images),
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    // Return user-friendly error message
    return NextResponse.json(
      { error: 'Unable to complete your booking. Please try again or contact support.' },
      { status: 500 }
    );
  }
}
