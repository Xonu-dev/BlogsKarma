import { NextRequest, NextResponse } from 'next/server';
import { updateTag, deleteTag } from '@/lib/db';
import { getAuthFromCookie } from '@/lib/auth';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const ok = await updateTag(params.id, body.name, body.slug);

    if (!ok) {
      return NextResponse.json({ error: 'Failed to update tag' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('PUT /api/tags/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to update tag' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const admin = await getAuthFromCookie();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const ok = await deleteTag(params.id);

  if (!ok) {
    return NextResponse.json({ error: 'Failed to delete tag' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
