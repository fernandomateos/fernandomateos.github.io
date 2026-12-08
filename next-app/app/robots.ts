import type { MetadataRoute } from 'next';

// Open to search engines and AI crawlers. /pater is a private exercise app: keep it out of results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/pater', '/pater/'] }],
    sitemap: 'https://fernandomateos.com/sitemap.xml',
    host: 'https://fernandomateos.com',
  };
}
