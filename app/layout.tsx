import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import ConsentBanner from '@/components/ConsentBanner';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const TITLE = 'Arnaud Duthoit — Développeur web & intégrateur IA';

const DESCRIPTION =
  'Développeur web & intégrateur IA dans les Hauts-de-France : création et refonte de sites, référencement, automatisations et outils sur mesure. Getlink, Europorte, TPS…';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://arnaudduthoit.fr/#person',
      name: 'Arnaud Duthoit',
      url: 'https://arnaudduthoit.fr',
      image: 'https://arnaudduthoit.fr/og.png',
      email: 'mailto:contact@arnaudduthoit.fr',
      jobTitle: 'Développeur web & intégrateur IA',
      description: DESCRIPTION,
      worksFor: {
        '@type': 'Organization',
        name: "Canopea - Agence de Com'",
        url: 'https://canopea-webmarketing.fr',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Aulnoye-Aymeries',
        addressRegion: 'Hauts-de-France',
        addressCountry: 'FR',
      },
      sameAs: [
        'https://www.linkedin.com/in/arnaud-duthoit/',
        'https://github.com/ArnaudDuthoit',
      ],
      knowsAbout: [
        'Création de sites internet', 'Référencement naturel (SEO)', 'Automatisation', 'Intelligence artificielle',
        'WordPress', 'Elementor', 'Next.js', 'PHP', 'Node.js', 'Symfony', 'n8n',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://arnaudduthoit.fr/#website',
      url: 'https://arnaudduthoit.fr',
      name: 'Arnaud Duthoit',
      inLanguage: 'fr-FR',
      publisher: { '@id': 'https://arnaudduthoit.fr/#person' },
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL('https://arnaudduthoit.fr'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Arnaud Duthoit', url: 'https://arnaudduthoit.fr' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://arnaudduthoit.fr',
    siteName: 'Arnaud Duthoit',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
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
      <body>
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
