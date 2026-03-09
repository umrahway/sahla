import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/site-content - Public endpoint to get site content for frontend
export async function GET() {
  try {
    const allContent = await db.siteContent.findMany({
      where: { isActive: true },
    });

    // Convert to object format
    const contentMap: Record<string, unknown> = {};
    allContent.forEach((item) => {
      try {
        contentMap[item.section] = JSON.parse(item.content);
      } catch {
        contentMap[item.section] = item.content;
      }
    });

    return NextResponse.json({ content: contentMap });
  } catch (error) {
    console.error('Error fetching site content:', error);
    return NextResponse.json({ content: {} }, { status: 200 });
  }
}
