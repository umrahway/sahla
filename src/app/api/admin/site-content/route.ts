import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/site-content - Get all site content or specific section
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const section = searchParams.get('section');

    if (section) {
      // Get specific section
      const content = await db.siteContent.findUnique({
        where: { section },
      });
      return NextResponse.json({ content });
    }

    // Get all site content
    const allContent = await db.siteContent.findMany({
      orderBy: { section: 'asc' },
    });

    // Convert to object format for easier use
    const contentMap: Record<string, unknown> = {};
    allContent.forEach((item) => {
      try {
        contentMap[item.section] = JSON.parse(item.content);
      } catch {
        contentMap[item.section] = item.content;
      }
    });

    return NextResponse.json({ content: contentMap, items: allContent });
  } catch (error) {
    console.error('Error fetching site content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch site content' },
      { status: 500 }
    );
  }
}

// POST /api/admin/site-content - Create or update site content
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, section, content } = body;

    if (!adminId || !section || content === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: adminId, section, content' },
        { status: 400 }
      );
    }

    // Verify admin access (only ADMIN role can modify site content)
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      );
    }

    // Convert content to JSON string if it's an object
    const contentStr = typeof content === 'string' ? content : JSON.stringify(content);

    // Upsert the content
    const siteContent = await db.siteContent.upsert({
      where: { section },
      create: {
        section,
        content: contentStr,
      },
      update: {
        content: contentStr,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: adminId,
        action: 'UPDATE',
        entity: 'SiteContent',
        entityId: siteContent.id,
        details: JSON.stringify({ section }),
      },
    });

    return NextResponse.json({ success: true, content: siteContent });
  } catch (error) {
    console.error('Error saving site content:', error);
    return NextResponse.json(
      { error: 'Failed to save site content' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/site-content - Delete a section (reset to default)
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, section } = body;

    if (!adminId || !section) {
      return NextResponse.json(
        { error: 'Missing required fields: adminId, section' },
        { status: 400 }
      );
    }

    // Verify admin access
    const admin = await db.user.findUnique({
      where: { id: adminId },
      select: { role: true },
    });

    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      );
    }

    await db.siteContent.delete({
      where: { section },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting site content:', error);
    return NextResponse.json(
      { error: 'Failed to delete site content' },
      { status: 500 }
    );
  }
}
