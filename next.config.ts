import type { NextConfig } from "next";

// Content-Security-Policy : liste blanche des origines autorisées.
// - 'unsafe-inline' (scripts) : requis par les scripts d'hydratation de Next.js et le JSON-LD ;
//   on restreint quand même les domaines externes à Google Tag Manager / Analytics (chargés après consentement).
// - 'unsafe-inline' (styles) : le site utilise des styles en ligne (React style={…}).
// Appliquée en production seulement : le mode dev de Next.js a besoin d'eval et du WebSocket de rechargement.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "font-src 'self'",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,   // ne pas annoncer « Next.js » dans les en-têtes HTTP
  // Pas de redimensionnement à la volée : /_next/image répond 404, personne ne peut faire travailler le serveur
  // en boucle. Les images de public/ sont déjà à la bonne taille.
  images: {
    unoptimized: true,
  },
  // SEO : une seule adresse pour Google (www.arnaudduthoit.fr -> arnaudduthoit.fr, 301 permanent)
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.arnaudduthoit.fr' }],
        destination: 'https://arnaudduthoit.fr/:path*',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',  value: 'nosniff' },
          { key: 'X-Frame-Options',          value: 'DENY' },
          { key: 'Referrer-Policy',          value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',       value: 'camera=(), microphone=(), geolocation=()' },
          // HTTPS forcé pendant 1 an (sans includeSubDomains : les sous-domaines du VPS gardent leur propre réglage)
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          ...(isProd ? [{ key: 'Content-Security-Policy', value: CSP }] : []),
        ],
      },
      {
        source: '/:path*\\.(png|jpg|jpeg|webp|avif|svg|ico|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
