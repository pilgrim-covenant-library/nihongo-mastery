import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers/Providers';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Nihongo Mastery - Japanese Learning App',
  description: 'Master Japanese from N5 to N1 with spaced repetition, Greek lens grammar insights, and personalized learning paths.',
  keywords: ['Japanese', 'JLPT', 'language learning', 'spaced repetition', 'N5', 'N4', 'N3', 'N2', 'N1'],
  authors: [{ name: 'Jonathan' }],
  openGraph: {
    title: 'Nihongo Mastery',
    description: 'Master Japanese from N5 to N1',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Noto Sans JP for Japanese text */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
