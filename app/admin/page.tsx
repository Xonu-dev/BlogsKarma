import { getBlogs, getCategories, getTags } from '@/lib/db';
import { FileText, FolderTree, Tag, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [blogs, categories, tags] = await Promise.all([
    getBlogs(),
    getCategories(),
    getTags(),
  ]);

  const totalReadTime = blogs.reduce((sum, b) => sum + (b.read_time || 0), 0);
  const latestBlog = blogs[0];

  const stats = [
    {
      label: 'Total Blogs',
      value: blogs.length,
      icon: FileText,
      color: 'blue',
      iconBg: 'bg-blue-50',
      iconText: 'text-blue-600',
    },
    {
      label: 'Categories',
      value: categories.length,
      icon: FolderTree,
      color: 'emerald',
      iconBg: 'bg-emerald-50',
      iconText: 'text-emerald-600',
    },
    {
      label: 'Tags',
      value: tags.length,
      icon: Tag,
      color: 'amber',
      iconBg: 'bg-amber-50',
      iconText: 'text-amber-600',
    },
    {
      label: 'Total Read Time',
      value: `${totalReadTime} min`,
      icon: Calendar,
      color: 'purple',
      iconBg: 'bg-purple-50',
      iconText: 'text-purple-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">Overview of your blog content</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-6 shadow-sm border border-stone-100"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 ${stat.iconBg} rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.iconText}`} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Blog */}
      {latestBlog && (
        <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden mb-8">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-lg font-semibold text-slate-800">Latest Blog</h2>
          </div>
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-16 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                {latestBlog.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={latestBlog.image_url}
                    alt={latestBlog.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-slate-800 line-clamp-1">{latestBlog.title}</h3>
                {latestBlog.excerpt && (
                  <p className="text-sm text-slate-500 line-clamp-2 mt-1">{latestBlog.excerpt}</p>
                )}
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                  <span>{latestBlog.author}</span>
                  {latestBlog.published_at && (
                    <span>{format(new Date(latestBlog.published_at), 'MMM d, yyyy')}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-semibold text-slate-800">Recent Blogs</h2>
        </div>
        {blogs.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No blogs yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {blogs.slice(0, 5).map((blog) => (
              <div key={blog.id} className="p-4 flex items-center gap-4 hover:bg-stone-50 transition-colors">
                <div className="w-12 h-10 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                  {blog.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-slate-300" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 line-clamp-1 text-sm">{blog.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {blog.published_at ? format(new Date(blog.published_at), 'MMM d, yyyy') : '—'}
                  </p>
                </div>
                {blog.category && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 flex-shrink-0">
                    {blog.category}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
