import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BlogForm } from '../_components/BlogForm';

export default function NewBlogPage() {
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
        <h1 className="text-3xl font-bold text-slate-800">New Blog</h1>
        <p className="text-slate-500 mt-1">Create a new blog post</p>
      </div>

      <BlogForm redirectPath="/admin/blog/all" />
    </div>
  );
}
