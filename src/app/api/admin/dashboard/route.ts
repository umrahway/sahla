import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/dashboard - Get dashboard statistics
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    // Verify user is admin/manager
    const user = await db.user.findUnique({
      where: { id: userId || '' },
      select: { role: true },
    });

    if (!user || (user.role !== 'ADMIN' && user.role !== 'MANAGER')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Get statistics
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalRevenue,
      paidRevenue,
      totalCustomers,
      totalPackages,
      activePackages,
      recentBookings,
    ] = await Promise.all([
      db.booking.count(),
      db.booking.count({ where: { status: 'PENDING' } }),
      db.booking.count({ where: { status: 'CONFIRMED' } }),
      db.booking.aggregate({ _sum: { totalAmount: true } }),
      db.booking.aggregate({ _sum: { paidAmount: true }, where: { paymentStatus: 'PAID' } }),
      db.user.count({ where: { role: 'CUSTOMER' } }),
      db.package.count(),
      db.package.count({ where: { isActive: true } }),
      db.booking.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          package: { select: { name: true } },
          travelers: { select: { firstName: true, lastName: true } },
        },
      }),
    ]);

    // Get monthly revenue for chart
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyBookings = await db.booking.findMany({
      where: {
        createdAt: { gte: sixMonthsAgo },
        paymentStatus: { in: ['PAID', 'PARTIAL'] },
      },
      select: {
        createdAt: true,
        paidAmount: true,
      },
    });

    // Group by month
    const monthlyRevenue: Record<string, number> = {};
    monthlyBookings.forEach((booking) => {
      const month = booking.createdAt.toISOString().slice(0, 7);
      monthlyRevenue[month] = (monthlyRevenue[month] || 0) + (booking.paidAmount || 0);
    });

    // Get booking status distribution
    const bookingStatusCounts = await db.booking.groupBy({
      by: ['status'],
      _count: true,
    });

    // Get payment status distribution
    const paymentStatusCounts = await db.booking.groupBy({
      by: ['paymentStatus'],
      _count: true,
    });

    return NextResponse.json({
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        totalRevenue: totalRevenue._sum.totalAmount || 0,
        paidRevenue: paidRevenue._sum.paidAmount || 0,
        totalCustomers,
        totalPackages,
        activePackages,
      },
      recentBookings: recentBookings.map((b) => ({
        ...b,
        travelerCount: b.travelers.length,
      })),
      charts: {
        monthlyRevenue: Object.entries(monthlyRevenue)
          .map(([month, amount]) => ({ month, amount }))
          .sort((a, b) => a.month.localeCompare(b.month)),
        bookingStatus: bookingStatusCounts.map((s) => ({
          status: s.status,
          count: s._count,
        })),
        paymentStatus: paymentStatusCounts.map((s) => ({
          status: s.paymentStatus,
          count: s._count,
        })),
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
