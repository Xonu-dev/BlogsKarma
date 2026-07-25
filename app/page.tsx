import { supabase } from '@/lib/supabase';
import type { Blog } from '@/lib/supabase';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnquiryForm from '@/components/EnquiryForm';
import { format } from 'date-fns';

async function getBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('published_at', { ascending: false });
  if (error) return [];
  return data || [];
}

export default async function HomePage() {
  const blogs = await getBlogs();

  return (
    <div style={{ fontFamily: '"Open Sans", sans-serif', color: '#444' }}>
      <Header />

      {/* ── Hero ── */}
      <div id="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="mbold">Blogs</h1>
            <p className="sdbold">Ayurvedic Kidney Treatment</p>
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

      {/* ── Blogs Section ── */}
      <section style={{ padding: '45px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 15px' }}>
          <div className="section-title">
            <h2>Blogs</h2>
          </div>
          {blogs.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>No blogs found.</p>
          ) : (
            <div className="blogs-grid">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      </section>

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

      {/* ── Map + Contact ── */}
      <section>
        <iframe
          loading="lazy"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13999.691956275934!2d77.1139328!3d28.6919502!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d035b0db76e65%3A0xc5f487a8bbef6e4d!2sKarma%20Ayurveda%20Hospital!5e0!3m2!1sen!2sin!4v1697113465320!5m2!1sen!2sin"
          width="100%" height="350"
          style={{ border: 0, display: 'block' }}
          allowFullScreen referrerPolicy="no-referrer-when-downgrade"
          title="Karma Ayurveda Map"
        />
        <div className="contact-wrap">
          <div className="contact-info-grid">
            <div className="contact-info-item">
              <i className="bi bi-geo-alt" />
              <div>
                <h3>Location:</h3>
                <p>Second Floor, 77, Block C, Tarun Enclave, Pitampura, New Delhi, Delhi, 110034</p>
              </div>
            </div>
            <div className="contact-info-item">
              <i className="bi bi-envelope" />
              <div>
                <h3>Email:</h3>
                <p><a href="mailto:drkarmaayurveda@gmail.com" style={{ color: '#0a5041' }}>drkarmaayurveda@gmail.com</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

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

function BlogCard({ blog }: { blog: Blog }) {
  const date = blog.published_at ? format(new Date(blog.published_at), 'MMM d, yyyy') : '';
  return (
    <Link href={`/blog/${blog.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <article className="blog-card">
        <div className="blog-card-img">
          <Image
            src={blog.image_url || 'https://www.karmaayurveda.com/assets/image/dr-Puneet-dhawan.png'}
            alt={blog.title}
            fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            style={{ objectFit: 'cover' }}
            unoptimized={blog.image_url?.includes('karmaayurveda.com') || !blog.image_url}
          />
        </div>
        <div className="blog-card-body">
          {date && (
            <div className="blog-card-meta">
              <span><i className="bi bi-calendar3" /> {date}</span>
              {blog.read_time && <span><i className="bi bi-clock" /> {blog.read_time} min read</span>}
            </div>
          )}
          <h3>{blog.title}</h3>
          {blog.excerpt && <p>{blog.excerpt}</p>}
          <span className="read-more">Read More</span>
        </div>
      </article>
    </Link>
  );
}
