import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono, Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';
import { ArtDefs } from '@/art/primitives';
import { HEAD_SCRIPT } from '@/motion/query';
import './globals.css';

const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
});

const body = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Redbox is back. Pay for the movie. Not the month.',
  description:
    'The red kiosk is back. Pick a film, pay for that film, and nothing else.',
  // What a shared link shows. The image is opengraph-image.png beside this file.
  metadataBase: new URL('https://redbox-revival.vercel.app'),
  openGraph: {
    title: 'Redbox is back.',
    description: 'Pay for the movie. Not the month.',
    url: '/',
    siteName: 'Redbox',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Redbox is back.',
    description: 'Pay for the movie. Not the month.',
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#10142b',
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides motion and pinning before first paint. See motion/query.ts. */}
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <ArtDefs />
        {children}
      </body>
    </html>
  );
}
