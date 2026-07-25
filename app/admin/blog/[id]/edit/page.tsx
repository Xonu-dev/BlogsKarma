import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Blog } from '@/lib/supabase';
import { BlogForm } from '../../_components/BlogForm';

async function getBlog(id: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error || !data) return null;
  return data;
}

interface EditBlogPageProps {
  params: { id: string };
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const blog = await getBlog(params.id);

  if (!blog) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Edit Blog</h1>
        <p className="text-slate-500 mt-1">Editing: {blog.title}</p>
      </div>

      <BlogForm blog={blog} redirectPath="/admin" />
    </div>
  );
}
