import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { error } = await supabase
    .from('blogs')
    .insert({
      title: body.title,
      slug: body.slug,
      subtitle: body.subtitle || null,
      category: body.category || null,
      author: body.author || 'Dr. Puneet Dhawan',
      image_url: body.image_url || null,
      read_time: body.read_time || 5,
      excerpt: body.excerpt || null,
      content: body.content,
      published_at: body.published_at || new Date().toISOString(),
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
