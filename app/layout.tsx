import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Crescentia India Ventures | Premium Construction & Project Management',
  description: 'Crescentia India Ventures — a world-class construction and project management company delivering exceptional results through innovation, integrity, and excellence.',
  openGraph: {
    title: 'Crescentia India Ventures',
    description: 'Elevating Vision. Delivering Excellence.',
    images: [{ url: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-luxury-black text-white font-body antialiased">{children}</body>
    </html>
  );
}
