import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Glass121 — B2B Glass Industry Platform',
  description:
    'The global AI-powered B2B platform for the glass industry. Discover, compare, and source glass products — Float, Tempered, Laminated, Low-E, Tinted, Frosted — with smart recommendations and instant quotes.',
  keywords: [
    'glass',
    'B2B',
    'float glass',
    'tempered glass',
    'laminated glass',
    'low-E glass',
    'glass marketplace',
    'glass supplier',
    'glass quote',
    'commercial glazing',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Navbar />
        <main style={{ flex: 1, paddingTop: 72 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
