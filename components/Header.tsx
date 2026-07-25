'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<'diseases' | 'clinics' | null>(null);

  return (
    <>
      {/* ── Topbar ── */}
      <div id="topbar">
        <div className="topbar-inner">
          <div className="topbar-social">
            {[
              ['https://twitter.com/KarmaAyurveda', 'bi-twitter-x'],
              ['https://www.facebook.com/karmaayurveda.in', 'bi-facebook'],
              ['https://www.instagram.com/karmaayurveda.in/', 'bi-instagram'],
              ['https://www.youtube.com/karmaayurveda', 'bi-youtube'],
              ['https://www.whatsapp.com/channel/0029Va5mu2WAjPXVcN5Jap3A', 'bi-whatsapp'],
            ].map(([href, icon]) => (
              <a key={icon} href={href} target="_blank" rel="noreferrer">
                <i className={`bi ${icon}`} />
              </a>
            ))}
          </div>

          <div className="topbar-phones">
            <div className="topbar-phone-item">
              <Image src="https://www.karmaayurveda.com/assets/all-icon/usa.png" alt="USA" width={22} height={14} unoptimized />
              <div>
                <span style={{ display: 'block', color: '#ccc', fontSize: 11 }}>For USA Patients</span>
                <a href="tel:+19298008690">+1 929-800-8690</a>
              </div>
            </div>
            <div className="topbar-phone-item">
              <Image src="https://www.karmaayurveda.com/assets/all-icon/india.jpg" alt="India" width={22} height={14} unoptimized />
              <div>
                <span style={{ display: 'block', color: '#ccc', fontSize: 11 }}>For Kidney Diseases</span>
                <a href="tel:9971928080">9971928080</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Header ── */}
      <div id="header">
        <div className="header-inner">
          <Link href="/" className="header-logo">
            <Image
              src="https://www.karmaayurveda.com/assets/image/karma-ayurveda-logo.png"
              alt="Karma Ayurveda"
              width={130} height={60} unoptimized
              style={{ height: 60, width: 'auto' }}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="header-nav">
            <ul>
              <li><Link href="/" className="nav-item-btn" style={{ color: '#2c4964' }}>Home</Link></li>
              <li><a href="https://www.karmaayurveda.com/about-us" target="_blank" rel="noreferrer">About</a></li>
              <li><a href="https://www.karmaayurveda.com/doctor" target="_blank" rel="noreferrer">Doctors</a></li>

              {/* Diseases dropdown */}
              <li
                onMouseEnter={() => setDropdown('diseases')}
                onMouseLeave={() => setDropdown(null)}
              >
                <button className="nav-item-btn">
                  Diseases <i className="bi bi-chevron-down" style={{ fontSize: 11 }} />
                </button>
                {dropdown === 'diseases' && (
                  <div className="mega-dropdown">
                    <div className="dropdown-column">
                      {[['kidney-disease','Kidney'],['parkinson','Parkinson'],['gallbladder','Gallbladder'],['knee-pain','Knee Pain'],['psoriasis','Psoriasis'],['diabetes','Diabetes'],['cancer','Cancer']].map(([path, label]) => (
                        <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer">{label}</a>
                      ))}
                    </div>
                    <div className="dropdown-column">
                      {[['pcod','PCOD'],['arthritis','Arthritis'],['leucoderma','Leucoderma'],['ed','Erectile Dysfunction'],['cerebral-palsy','Cerebral Palsy'],['alzheimer','Alzheimer'],['eczema','Eczema']].map(([path, label]) => (
                        <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer">{label}</a>
                      ))}
                    </div>
                    <div className="dropdown-column">
                      {[['panchkarma','Panchkarma'],['mnd','Motor Neuron Disease'],['jaundice','Jaundice'],['liver-cirrhosis','Liver Cirrhosis'],['fatty-liver','Fatty Liver']].map(([path, label]) => (
                        <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer">{label}</a>
                      ))}
                    </div>
                  </div>
                )}
              </li>

              <li><a href="https://www.karmaayurveda.com/testimonials" target="_blank" rel="noreferrer">Testimonials</a></li>
              <li><a href="https://www.karmaayurveda.com/media-articles" target="_blank" rel="noreferrer">Media</a></li>
              <li><a href="https://www.karmaayurveda.com/faqs" target="_blank" rel="noreferrer">FAQs</a></li>
              <li><Link href="/" style={{ color: '#0a5041', fontWeight: 700 }}>Blogs</Link></li>

              {/* Clinics dropdown */}
              <li
                onMouseEnter={() => setDropdown('clinics')}
                onMouseLeave={() => setDropdown(null)}
              >
                <button className="nav-item-btn">
                  Our Clinics <i className="bi bi-chevron-down" style={{ fontSize: 11 }} />
                </button>
                {dropdown === 'clinics' && (
                  <div className="clinic-dropdown">
                    {[
                      ['jaipur','Jaipur – Vaishali Nagar'],['jaipur_pratap_nagar','Jaipur – Pratap Nagar'],
                      ['delhi','Delhi – Pitampura'],['delhi-dwarka','Delhi – Dwarka'],
                      ['delhi-janakpuri','Delhi – Janakpuri'],['patna','Patna'],
                      ['bangalore','Bangalore'],['mumbai','Mumbai'],['navi-mumbai','Navi Mumbai'],
                      ['lucknow_gomti_nagar','Lucknow Gomti Nagar'],['lucknow_vikas_nagar','Lucknow Vikas Nagar'],
                      ['noida','Noida'],['udaipur','Udaipur'],['gurugram','Gurugram'],
                    ].map(([path, label]) => (
                      <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer">{label}</a>
                    ))}
                  </div>
                )}
              </li>
            </ul>
            <a href="https://www.karmaayurveda.com/contactus" target="_blank" rel="noreferrer" className="appointment-btn">
              Contact Us
            </a>
          </nav>

          {/* Mobile toggle */}
          <button className="mobile-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <i className="bi bi-list" />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      {mobileOpen && (
        <div className="mobile-drawer">
          <button className="mobile-drawer-close" onClick={() => setMobileOpen(false)} aria-label="Close">
            <i className="bi bi-x" />
          </button>
          <nav>
            <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/" onClick={() => setMobileOpen(false)} style={{ color: '#ffd700', fontWeight: 700 }}>Blogs</Link>
            <a href="https://www.karmaayurveda.com/about-us" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>About</a>
            <a href="https://www.karmaayurveda.com/doctor" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>Doctors</a>
            <a href="https://www.karmaayurveda.com/testimonials" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>Testimonials</a>
            <a href="https://www.karmaayurveda.com/faqs" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>FAQs</a>
            <div className="mobile-drawer-section-title">Diseases</div>
            {[['kidney-disease','Kidney'],['knee-pain','Knee Pain'],['diabetes','Diabetes'],['arthritis','Arthritis'],['parkinson','Parkinson'],['cancer','Cancer'],['fatty-liver','Fatty Liver']].map(([path, label]) => (
              <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>{label}</a>
            ))}
            <div className="mobile-drawer-section-title">Our Clinics</div>
            {[['delhi','Delhi – Pitampura'],['mumbai','Mumbai'],['bangalore','Bangalore'],['jaipur','Jaipur'],['noida','Noida']].map(([path, label]) => (
              <a key={path} href={`https://www.karmaayurveda.com/${path}`} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>{label}</a>
            ))}
            <a href="https://www.karmaayurveda.com/contactus" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}
              style={{ background: '#0a5041', borderRadius: 5, margin: '16px', textAlign: 'center' }}>
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
