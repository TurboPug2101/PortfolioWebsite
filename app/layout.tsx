import type { Metadata } from 'next';
import { Inter_Tight, Newsreader, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ishank Rajpal — Data Engineer / AI Systems',
  description:
    'Data engineer with a strong pull toward AI systems — building evaluation pipelines, agentic workflows, and the un-glamorous plumbing that makes them trustworthy.',
  openGraph: {
    title: 'Ishank Rajpal — Data Engineer / AI Systems',
    description:
      'Data engineer with a strong pull toward AI systems — building evaluation pipelines, agentic workflows, and the un-glamorous plumbing that makes them trustworthy.',
    images: ['/og.png'],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${newsreader.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
