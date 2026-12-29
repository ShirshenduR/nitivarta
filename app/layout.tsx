import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nitivarta | Strategy. Intelligence. Influence.',
  description:
    'Nitivarta is a strategic communications and growth consultancy blending AI, research, creativity and execution to build brands, shape perception and accelerate growth.',
  keywords: [
    'Nitivarta',
    'PR agency India',
    'strategic communications',
    'brand building',
    'public relations',
    'election management',
  ],
  icons: {
    icon: '/images/logo-icon.webp',
  },
  openGraph: {
    title: 'Nitivarta | Strategy. Intelligence. Influence.',
    description:
      'AI-powered growth, brand building, corporate communications and election management.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f7f3',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
