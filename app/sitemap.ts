import type { MetadataRoute } from 'next';
import { PROJECTS, SITE } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: 'monthly', priority: 1 },
    ...PROJECTS.map((p) => ({ url: `${SITE.url}/work/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.8 })),
  ];
}
