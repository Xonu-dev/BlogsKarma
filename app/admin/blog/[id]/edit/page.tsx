import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getBlogById } from '@/lib/db';
import type { Blog } from '@/lib/db';
import { BlogForm } from '../../_components/BlogForm';

export const dynamic = 'force-dynamic';

interface EditBlogPageProps {
  params: { id: string };
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const blog = await getBlogById(params.id);

  if (!blog) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/blog/all"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Blogs
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Edit Blog</h1>
        <p className="text-slate-500 mt-1">Editing: {blog.title}</p>
      </div>

      <BlogForm blog={blog} redirectPath="/admin/blog/all" />
    </div>
  );
}
