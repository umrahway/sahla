import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/reviews - Get reviews
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const packageId = searchParams.get('packageId');
    const approved = searchParams.get('approved');

    const where: Record<string, unknown> = {};
    
    if (packageId) {
      where.packageId = packageId;
    }
    
    if (approved === 'true') {
      where.isApproved = true;
    }

    const reviews = await db.review.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        package: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

// POST /api/reviews - Create a review
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, packageId, rating, title, comment } = body;

    // Validate input
    if (!userId || !packageId || !rating || !comment) {
      return NextResponse.json(
        { error: 'User ID, package ID, rating, and comment are required' },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Check if user already reviewed this package
    const existingReview = await db.review.findUnique({
      where: {
        userId_packageId: {
          userId,
          packageId,
        },
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { error: 'You have already reviewed this package' },
        { status: 400 }
      );
    }

    const review = await db.review.create({
      data: {
        userId,
        packageId,
        rating,
        title: title || null,
        comment,
        isApproved: false, // Reviews need approval
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        package: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
