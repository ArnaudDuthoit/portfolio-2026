import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Arnaud Duthoit',
  description: 'nerd. running. passionné.',
  metadataBase: new URL('https://arnaudduthoit.fr'),
  openGraph: {
    title: 'Arnaud Duthoit',
    description: 'nerd. running. passionné.',
    url: 'https://arnaudduthoit.fr',
    siteName: 'Arnaud Duthoit',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Arnaud Duthoit' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arnaud Duthoit',
    description: 'nerd. running. passionné.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jetbrainsMono.variable}>
      <body>{children}</body>
    </html>
  );
}
