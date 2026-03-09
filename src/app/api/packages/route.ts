import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/packages - List all packages
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const featured = searchParams.get('featured');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const duration = searchParams.get('duration');
    const search = searchParams.get('search');

    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (featured === 'true') {
      where.featured = true;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) {
        (where.price as Record<string, unknown>).gte = parseFloat(minPrice);
      }
      if (maxPrice) {
        (where.price as Record<string, unknown>).lte = parseFloat(maxPrice);
      }
    }

    if (duration) {
      where.duration = { lte: parseInt(duration) };
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const packages = await db.package.findMany({
      where,
      include: {
        makkahHotel: true,
        madinahHotel: true,
        reviews: {
          where: { isApproved: true },
          select: {
            rating: true,
          },
        },
      },
      orderBy: [
        { featured: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    // Calculate average rating for each package
    const packagesWithRating = packages.map((pkg) => {
      const avgRating = pkg.reviews.length > 0
        ? pkg.reviews.reduce((sum, r) => sum + r.rating, 0) / pkg.reviews.length
        : 0;
      
      return {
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
        reviews: undefined,
      };
    });

    return NextResponse.json(packagesWithRating);
  } catch (error) {
    console.error('Error fetching packages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

// POST /api/packages - Create a new package (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newPackage = await db.package.create({
      data: {
        name: body.name,
        description: body.description,
        duration: body.duration,
        price: body.price,
        currency: body.currency || 'MUR',
        availableSeats: body.availableSeats,
        bookedSeats: body.bookedSeats || 0,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        images: JSON.stringify(body.images || []),
        itinerary: JSON.stringify(body.itinerary || []),
        inclusions: JSON.stringify(body.inclusions || []),
        exclusions: body.exclusions ? JSON.stringify(body.exclusions) : null,
        makkahHotelId: body.makkahHotelId || null,
        madinahHotelId: body.madinahHotelId || null,
        isActive: body.isActive ?? true,
        featured: body.featured ?? false,
      },
      include: {
        makkahHotel: true,
        madinahHotel: true,
      },
    });

    return NextResponse.json(newPackage, { status: 201 });
  } catch (error) {
    console.error('Error creating package:', error);
    return NextResponse.json(
      { error: 'Failed to create package' },
      { status: 500 }
    );
  }
}
