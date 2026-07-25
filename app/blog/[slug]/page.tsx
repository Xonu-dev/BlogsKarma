import { supabase } from '@/lib/supabase';
import type { Blog } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnquiryForm from '@/components/EnquiryForm';
import { format } from 'date-fns';

async function getBlog(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error || !data) return null;
  return data;
}

async function getRelatedBlogs(currentSlug: string): Promise<Blog[]> {
  const { data } = await supabase
    .from('blogs')
    .select('*')
    .neq('slug', currentSlug)
    .order('published_at', { ascending: false })
    .limit(5);
  return data || [];
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const [blog, related] = await Promise.all([
    getBlog(params.slug),
    getRelatedBlogs(params.slug),
  ]);

  if (!blog) notFound();

  const publishedDate = blog.published_at
    ? format(new Date(blog.published_at), 'MMMM d, yyyy')
    : '';

  return (
    <div style={{ fontFamily: '"Open Sans", sans-serif', color: '#444' }}>
      <Header />

      {/* ── Hero ── */}
      <div id="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="mbold" style={{ fontSize: 'clamp(26px, 4vw, 46px)' }}>
              {blog.title}
            </h1>
            {blog.subtitle && <p className="sdbold">{blog.subtitle}</p>}
            <p className="bold">100% Ayurvedic Treatment</p>
          </div>

          <div className="hero-center">
            <Image
              src="https://www.karmaayurveda.com/assets/image/dr-Puneet-dhawan.png"
              alt="Dr. Puneet Dhawan"
              width={260} height={320} unoptimized
              style={{ objectFit: 'contain', width: '100%', height: 'auto', maxHeight: 320 }}
            />
          </div>

          <div className="hero-right">
            <div className="hero-form-card">
              <EnquiryForm />
            </div>
            <span className="or-call-text">
              OR CALL <br />
              <a href="tel:+919971928080">+91-9971928080</a>
            </span>
          </div>
        </div>
      </div>

      {/* ── Content + Sidebar ── */}
      <div className="blog-detail-layout">

        {/* Main */}
        <main className="blog-detail-main">
          {blog.image_url && (
            <Image
              src={blog.image_url}
              alt={blog.title}
              width={800} height={450}
              unoptimized={blog.image_url.includes('karmaayurveda.com')}
              className="blog-main-img"
              priority
            />
          )}

          <div className="blog-meta">
            <span><i className="bi bi-person" /> {blog.author}</span>
            {publishedDate && <span><i className="bi bi-calendar3" /> {publishedDate}</span>}
            {blog.read_time && <span><i className="bi bi-clock" /> {blog.read_time} min read</span>}
            {blog.category && <span className="blog-cat-badge">{blog.category}</span>}
          </div>

          <Link href="/" className="back-link">
            <i className="bi bi-arrow-left" /> Back to All Blogs
          </Link>

          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          <div style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid #eee' }}>
            <Link href="/" className="back-link">
              <i className="bi bi-arrow-left" /> Back to All Blogs
            </Link>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="blog-detail-sidebar">
          <div className="sidebar-card">
            <h4>Get Best Ayurvedic Treatment</h4>
            <div style={{ textAlign: 'center', marginBottom: 14 }}>
              <Image
                src="https://www.karmaayurveda.com/assets/image/dr-Puneet-dhawan.png"
                alt="Dr. Puneet Dhawan"
                width={100} height={130} unoptimized
                style={{ objectFit: 'contain', width: 'auto', height: 130, margin: '0 auto' }}
              />
            </div>
            <EnquiryForm />
          </div>

          {related.length > 0 && (
            <div className="recent-posts-card">
              <h4>Recent Posts</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {related.map((r) => (
                  <li key={r.id} className="recent-post-item">
                    {r.image_url && (
                      <div className="recent-post-thumb">
                        <Image
                          src={r.image_url}
                          alt={r.title}
                          width={60} height={48}
                          unoptimized={r.image_url.includes('karmaayurveda.com')}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    )}
                    <div className="recent-post-info">
                      <Link href={`/blog/${r.slug}`}>{r.title}</Link>
                      {r.published_at && (
                        <span>{format(new Date(r.published_at), 'MMM d, yyyy')}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* ── Footer CTA ── */}
      <div className="footer-cta">
        <p>
          &ldquo;Ready to experience the rejuvenating benefits of Ayurveda and embark on your journey
          to wellness? Click the button below to schedule your consultation and take the first step
          towards a healthier, more balanced you. Your path to holistic well-being starts here.&rdquo;
        </p>
        <a href="https://www.karmaayurveda.com/contactus" target="_blank" rel="noreferrer" className="btn-book">
          Book Consultation Now
        </a>
      </div>

      <Footer />

      {/* Floating buttons */}
      <a href="http://wa.me/919971987770" className="fab-whatsapp" aria-label="WhatsApp">
        <i className="bi bi-whatsapp" />
      </a>
      <a href="tel:9971928080" className="fab-phone" aria-label="Call">
        <i className="bi bi-telephone" />
      </a>
    </div>
  );
}
