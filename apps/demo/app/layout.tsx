import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'sizerun — wholesale ordering demo',
  description: 'Headless React component for B2B size × color ordering with pooled tiered pricing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
