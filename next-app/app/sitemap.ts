import type { MetadataRoute } from 'next';

// Only the pages linked from the home. Blog and Te Ayudo stay out until they are back in the nav.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://fernandomateos.com';
  return [
    {
      url: `${base}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${base}/es`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/cv`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/es/cv`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
