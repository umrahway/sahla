import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/bookings - List all bookings with filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const adminId = searchParams.get('adminId');
    const status = searchParams.get('status');
    const paymentStatus = searchParams.get('paymentStatus');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    // Verify admin/manager/staff access
    const admin = await db.user.findUnique({
      where: { id: adminId || '' },
      select: { role: true },
    });

    if (!admin || admin.role === 'CUSTOMER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const where: Record<string, unknown> = {};

    if (status && status !== 'all') {
      where.status = status;
    }

    if (paymentStatus && paymentStatus !== 'all') {
      where.paymentStatus = paymentStatus;
    }

    if (search) {
      where.OR = [
        { referenceNumber: { contains: search } },
        { contactEmail: { contains: search } },
        { contactPhone: { contains: search } },
        { user: { name: { contains: search } } },
        { user: { email: { contains: search } } },
      ];
    }

    const [bookings, total] = await Promise.all([
      db.booking.findMany({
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
            },
          },
          travelers: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              gender: true,
            },
          },
          payments: {
            select: {
              id: true,
              amount: true,
              paymentMethod: true,
              status: true,
              createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      db.booking.count({ where }),
    ]);

    return NextResponse.json({
      bookings: bookings.map((b) => ({
        ...b,
        travelerCount: b.travelers.length,
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/bookings - Update booking status/payment
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, bookingId, updateData } = body;

    // Verify admin/manager access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || (admin.role !== 'ADMIN' && admin.role !== 'MANAGER')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const updateFields: Record<string, unknown> = {};

    if (updateData.status) {
      updateFields.status = updateData.status;
    }

    if (updateData.paymentStatus) {
      updateFields.paymentStatus = updateData.paymentStatus;
    }

    if (updateData.paidAmount !== undefined) {
      updateFields.paidAmount = updateData.paidAmount;
    }

    if (updateData.notes !== undefined) {
      updateFields.notes = updateData.notes;
    }

    const updatedBooking = await db.booking.update({
      where: { id: bookingId },
      data: updateFields,
      include: {
        user: { select: { id: true, name: true, email: true } },
        package: { select: { id: true, name: true } },
        travelers: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'Booking',
        entityId: bookingId,
        details: JSON.stringify({
          referenceNumber: updatedBooking.referenceNumber,
          changes: updateFields,
        }),
      },
    });

    return NextResponse.json(updatedBooking);
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

// POST /api/admin/bookings - Add payment to booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, bookingId, payment } = body;

    // Verify admin/manager access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || (admin.role !== 'ADMIN' && admin.role !== 'MANAGER')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Get booking
    const booking = await db.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    // Create payment and update booking in transaction
    const result = await db.$transaction(async (tx) => {
      // Create payment record
      const newPayment = await tx.payment.create({
        data: {
          bookingId,
          amount: payment.amount,
          paymentMethod: payment.method,
          status: 'completed',
          transactionId: payment.transactionId || null,
          notes: payment.notes || null,
          processedBy: adminId,
          processedAt: new Date(),
        },
      });

      // Update booking paid amount
      const newPaidAmount = booking.paidAmount + payment.amount;
      const newPaymentStatus = newPaidAmount >= booking.totalAmount ? 'PAID' : 
                               newPaidAmount > 0 ? 'PARTIAL' : 'UNPAID';

      const updatedBooking = await tx.booking.update({
        where: { id: bookingId },
        data: {
          paidAmount: newPaidAmount,
          paymentStatus: newPaymentStatus,
        },
      });

      return { payment: newPayment, booking: updatedBooking };
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'CREATE',
        entity: 'Payment',
        entityId: result.payment.id,
        details: JSON.stringify({
          bookingId,
          referenceNumber: booking.referenceNumber,
          amount: payment.amount,
          method: payment.method,
        }),
      },
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Error adding payment:', error);
    return NextResponse.json(
      { error: 'Failed to add payment' },
      { status: 500 }
    );
  }
}
