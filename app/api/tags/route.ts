import { NextRequest, NextResponse } from 'next/server';
import { getTags, createTag } from '@/lib/db';
import { getAuthFromCookie } from '@/lib/auth';

export async function GET() {
  const tags = await getTags();
  return NextResponse.json({ tags });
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

    const id = await createTag(body.name, body.slug);

    if (!id) {
      return NextResponse.json(
        { error: 'Failed to create tag. Check for duplicate name/slug.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error('POST /api/tags failed:', err);
    return NextResponse.json({ error: 'Failed to create tag' }, { status: 500 });
  }
}
