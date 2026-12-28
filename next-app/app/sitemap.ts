import type { MetadataRoute } from 'next';
import { paths } from '@/lib/consulting';

const consultingPages = [paths.en, paths.es].flatMap((p) => [p.hub, p.data, p.biodiversity]);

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
    ...consultingPages.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
