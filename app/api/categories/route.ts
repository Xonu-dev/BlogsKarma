import { NextRequest, NextResponse } from 'next/server';
import { getCategories, createCategory } from '@/lib/db';
import { getAuthFromCookie } from '@/lib/auth';

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(request: NextRequest) {
  const admin = await getAuthFromCookie();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: 'Name and slug are required' },
        { status: 400 }
      );
    }

    const id = await createCategory(body.name, body.slug);

    if (!id) {
      return NextResponse.json(
        { error: 'Failed to create category. Check for duplicate name/slug.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error('POST /api/categories failed:', err);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
