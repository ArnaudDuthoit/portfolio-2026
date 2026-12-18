import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://arnaudduthoit.fr/',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://arnaudduthoit.fr/mentions-legales',
      lastModified: new Date('2026-12-18'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
