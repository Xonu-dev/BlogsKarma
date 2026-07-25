import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Explore Blogs on Ayurveda, Health & Wellness | Ayurvedic Treatment | Dr. Puneet Dhawan Kidney Expert',
  description: 'Explore insightful blogs on health, wellness, and Ayurveda at Karma Ayurveda. Our curated articles offer expert advice and tips for a holistic approach to well-being.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Raleway:wght@400;600;700;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
