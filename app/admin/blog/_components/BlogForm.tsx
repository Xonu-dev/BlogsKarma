'use client';

import { useState, useTransition, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Loader as Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Blog, Category, Tag } from '@/lib/db';
import { ImageUploader } from './ImageUploader';

interface BlogFormProps {
  blog?: Blog;
  redirectPath: string;
}

export function BlogForm({ blog, redirectPath }: BlogFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState(blog?.image_url || '');
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>(blog?.tags || []);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => {});
    fetch('/api/tags')
      .then((r) => r.json())
      .then((data) => setTags(data.tags || []))
      .catch(() => {});
  }, []);

  const addTag = (tagName: string) => {
    const trimmed = tagName.trim();
    if (trimmed && !selectedTags.includes(trimmed)) {
      setSelectedTags([...selectedTags, trimmed]);
    }
    setTagInput('');
  };

  const removeTag = (tagName: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tagName));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title'),
      slug: formData.get('slug'),
      subtitle: formData.get('subtitle') || null,
      category: formData.get('category') || null,
      author: formData.get('author') || 'Dr. Puneet Dhawan',
      image_url: imageUrl || null,
      read_time: parseInt(formData.get('read_time') as string) || 5,
      excerpt: formData.get('excerpt') || null,
      content: formData.get('content'),
      tags: selectedTags,
      published_at: formData.get('published_at') || new Date().toISOString(),
    };

    startTransition(async () => {
      try {
        const url = blog ? `/api/blogs/${blog.id}` : '/api/blogs';
        const method = blog ? 'PUT' : 'POST';

        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (result.error) {
          setError(result.error);
        } else {
          router.push(redirectPath);
          router.refresh();
        }
      } catch (err) {
        setError('An unexpected error occurred');
      }
    });
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const slugInput = e.currentTarget.form?.querySelector('[name="slug"]') as HTMLInputElement;
    if (slugInput && !blog) {
      slugInput.value = generateSlug(e.target.value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 space-y-6">
            <div>
              <Label htmlFor="title" className="text-base font-medium">
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                name="title"
                required
                defaultValue={blog?.title}
                onChange={handleTitleChange}
                placeholder="Enter blog title"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="slug" className="text-base font-medium">
                Slug <span className="text-red-500">*</span>
              </Label>
              <Input
                id="slug"
                name="slug"
                required
                defaultValue={blog?.slug}
                placeholder="url-friendly-slug"
                className="mt-2"
              />
              <p className="text-xs text-slate-500 mt-1">This will be used in the URL: /blog/slug</p>
            </div>

            <div>
              <Label htmlFor="subtitle" className="text-base font-medium">
                Subtitle
              </Label>
              <Input
                id="subtitle"
                name="subtitle"
                defaultValue={blog?.subtitle || ''}
                placeholder="Optional subtitle"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="excerpt" className="text-base font-medium">
                Excerpt
              </Label>
              <Textarea
                id="excerpt"
                name="excerpt"
                rows={3}
                defaultValue={blog?.excerpt || ''}
                placeholder="Brief summary shown in blog cards"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="content" className="text-base font-medium">
                Content <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="content"
                name="content"
                required
                rows={15}
                defaultValue={blog?.content}
                placeholder="Full blog content (HTML supported)"
                className="mt-2 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Settings */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 space-y-5">
            <h3 className="font-semibold text-slate-800">Publish Settings</h3>

            <div>
              <Label htmlFor="published_at" className="text-sm font-medium">
                Published Date
              </Label>
              <Input
                id="published_at"
                name="published_at"
                type="datetime-local"
                defaultValue={
                  blog?.published_at
                    ? new Date(blog.published_at).toISOString().slice(0, 16)
                    : new Date().toISOString().slice(0, 16)
                }
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="author" className="text-sm font-medium">
                Author
              </Label>
              <Input
                id="author"
                name="author"
                defaultValue={blog?.author || 'Dr. Puneet Dhawan'}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="read_time" className="text-sm font-medium">
                Read Time (minutes)
              </Label>
              <Input
                id="read_time"
                name="read_time"
                type="number"
                min="1"
                max="60"
                defaultValue={blog?.read_time || 5}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="category" className="text-sm font-medium">
                Category
              </Label>
              <select
                name="category"
                defaultValue={blog?.category || ''}
                className="mt-2 flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
              >
                <option value="">None</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags Multi-Select */}
            <div>
              <Label className="text-sm font-medium">Blog Tags</Label>
              <p className="text-xs text-slate-500 mt-1 mb-2">
                Type and press Enter to add, or pick from existing
              </p>

              {/* Selected tags */}
              {selectedTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-red-600 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Tag input */}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={() => tagInput && addTag(tagInput)}
                placeholder="Add a tag..."
                className="w-full px-3 py-2 rounded-md border border-slate-200 bg-white text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition-all"
              />

              {/* Suggested tags */}
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {tags
                    .filter((t) => !selectedTags.includes(t.name))
                    .slice(0, 8)
                    .map((tag) => (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => addTag(tag.name)}
                        className="px-2 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-600 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                      >
                        + {tag.name}
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 space-y-5">
            <h3 className="font-semibold text-slate-800">Featured Image</h3>

            <ImageUploader value={imageUrl} onChange={setImageUrl} />
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              disabled={isPending}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {blog ? 'Update Blog' : 'Publish Blog'}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
