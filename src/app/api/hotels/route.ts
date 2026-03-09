import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/hotels - List all hotels
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');

    const where: Record<string, unknown> = {};
    
    if (city) {
      where.city = city;
    }

    const hotels = await db.hotel.findMany({
      where,
      orderBy: [
        { rating: 'desc' },
        { name: 'asc' },
      ],
    });

    const formattedHotels = hotels.map((hotel) => ({
      ...hotel,
      amenities: JSON.parse(hotel.amenities),
      images: hotel.images ? JSON.parse(hotel.images) : [],
    }));

    return NextResponse.json(formattedHotels);
  } catch (error) {
    console.error('Error fetching hotels:', error);
    return NextResponse.json(
      { error: 'Failed to fetch hotels' },
      { status: 500 }
    );
  }
}

// POST /api/hotels - Create a new hotel (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const hotel = await db.hotel.create({
      data: {
        name: body.name,
        city: body.city,
        rating: body.rating,
        distanceToHaram: body.distanceToHaram || null,
        amenities: JSON.stringify(body.amenities || []),
        description: body.description || null,
        images: body.images ? JSON.stringify(body.images) : null,
      },
    });

    return NextResponse.json({
      ...hotel,
      amenities: JSON.parse(hotel.amenities),
      images: hotel.images ? JSON.parse(hotel.images) : [],
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating hotel:', error);
    return NextResponse.json(
      { error: 'Failed to create hotel' },
      { status: 500 }
    );
  }
}
