import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-jetbrains-mono',
});

const DESCRIPTION =
  'Développeur Web dans les Hauts-de-France. De l\'analyse du besoin à la formation client, je gère votre projet de A à Z : design, développement, mise en ligne et suivi. WordPress, Next.js, PHP.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arnaud Duthoit',
  url: 'https://arnaudduthoit.fr',
  jobTitle: 'Développeur Web',
  description: DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Aulnoyes-Aymeries',
    addressRegion: 'Hauts-de-France',
    addressCountry: 'FR',
  },
  sameAs: [
    'https://www.linkedin.com/in/arnaud-duthoit/',
    'https://github.com/ArnaudDuthoit',
    'https://www.strava.com/athletes/116250148',
  ],
  knowsAbout: ['WordPress', 'Elementor', 'Next.js', 'PHP', 'Node.js', 'Symfony', 'CSS', 'JavaScript', 'MySQL'],
};

export const metadata: Metadata = {
  title: 'Arnaud Duthoit — Développeur Web',
  description: DESCRIPTION,
  metadataBase: new URL('https://arnaudduthoit.fr'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Arnaud Duthoit', url: 'https://arnaudduthoit.fr' }],
  openGraph: {
    title: 'Arnaud Duthoit — Développeur Web',
    description: DESCRIPTION,
    url: 'https://arnaudduthoit.fr',
    siteName: 'Arnaud Duthoit',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Arnaud Duthoit — Développeur Web' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arnaud Duthoit — Développeur Web',
    description: DESCRIPTION,
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jetbrainsMono.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
