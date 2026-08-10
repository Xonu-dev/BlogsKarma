import { NextRequest, NextResponse } from 'next/server';
import { getBlogs, createBlog } from '@/lib/db';
import { getAuthFromCookie } from '@/lib/auth';

export async function GET() {
  try {
    const blogs = await getBlogs();
    return NextResponse.json(blogs);
  } catch (err) {
    console.error('GET /api/blogs failed:', err);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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

    const id = await createBlog({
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

    if (!id) {
      return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
    }

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error('POST /api/blogs failed:', err);
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
  }
}
