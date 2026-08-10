import { NextRequest, NextResponse } from 'next/server';
import { getBlogById, updateBlog, deleteBlog } from '@/lib/db';
import { getAuthFromCookie } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const blog = await getBlogById(params.id);
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    return NextResponse.json(blog);
  } catch (err) {
    console.error('GET /api/blogs/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 });
  }
}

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

    if (!body.title || !body.slug || !body.content) {
      return NextResponse.json(
        { error: 'title, slug and content are required' },
        { status: 400 }
      );
    }

    const ok = await updateBlog(params.id, {
      title: body.title,
      slug: body.slug,
      subtitle: body.subtitle || null,
      category: body.category || null,
      author: body.author || 'Dr. Puneet Dhawan',
      image_url: body.image_url || null,
      read_time: body.read_time ? Number(body.read_time) : 5,
      excerpt: body.excerpt || null,
      content: body.content,
      tags: Array.isArray(body.tags) ? body.tags : null,
      published_at: body.published_at || new Date().toISOString(),
    });

    if (!ok) {
      return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('PUT /api/blogs/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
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

  try {
    const ok = await deleteBlog(params.id);
    if (!ok) {
      return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/blogs/[id] failed:', err);
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}
