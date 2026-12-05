import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'sizerun — wholesale ordering demo',
  description:
    'Headless React component for B2B size × color ordering with pooled tiered pricing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans text-zinc-50 antialiased">{children}</body>
    </html>
  );
}
