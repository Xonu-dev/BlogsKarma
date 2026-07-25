'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, Tag } from 'lucide-react';
import type { Blog } from '@/lib/supabase';
import { format } from 'date-fns';

type Props = {
  blog: Blog;
  featured?: boolean;
};

const categoryColors: Record<string, string> = {
  'Kidney Health': 'bg-blue-50 text-blue-700 border-blue-200',
  'Diabetes': 'bg-orange-50 text-orange-700 border-orange-200',
  'Joint Health': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Liver Health': 'bg-purple-50 text-purple-700 border-purple-200',
  'About Karma Ayurveda': 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function BlogCard({ blog, featured = false }: Props) {
  const categoryStyle = blog.category
    ? categoryColors[blog.category] ?? 'bg-stone-50 text-stone-600 border-stone-200'
    : 'bg-stone-50 text-stone-600 border-stone-200';

  const publishedDate = blog.published_at
    ? format(new Date(blog.published_at), 'MMM d, yyyy')
    : '';

  return (
    <Link href={`/blog/${blog.slug}`} className="group block">
      <article
        className={`h-full bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm
          hover:shadow-xl hover:-translate-y-1 transition-all duration-300
          ${featured ? 'ring-2 ring-amber-200' : ''}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ height: featured ? '260px' : '220px' }}>
          {blog.image_url ? (
            <Image
              src={blog.image_url}
              alt={blog.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-amber-100 to-stone-200" />
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          {/* Featured badge */}
          {featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                Featured
              </span>
            </div>
          )}

          {/* Category badge */}
          {blog.category && (
            <div className="absolute top-4 right-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm bg-white/90 ${categoryStyle}`}>
                {blog.category}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3
            className={`font-serif font-bold text-stone-800 group-hover:text-amber-700 transition-colors leading-snug mb-3
              ${featured ? 'text-2xl' : 'text-xl'}`}
          >
            {blog.title}
          </h3>

          {blog.excerpt && (
            <p className="text-stone-500 text-sm leading-relaxed line-clamp-3 mb-5">
              {blog.excerpt}
            </p>
          )}

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-stone-400 pt-4 border-t border-stone-100">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {publishedDate}
            </span>
            {blog.read_time && (
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {blog.read_time} min read
              </span>
            )}
            <span className="ml-auto font-medium text-amber-700 group-hover:underline text-xs">
              Read more →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
