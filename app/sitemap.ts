import type { MetadataRoute } from 'next';
import { abs } from '@/lib/seo';
import { SERVICES } from '@/lib/services';
import { PROJECTS } from '@/lib/projects';
import { ARTICLES } from '@/lib/insights';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/services/', ...SERVICES.map((s) => `/services/${s.slug}/`), '/work/', ...PROJECTS.map((p) => `/work/${p.slug}/`), '/about/', '/insights/', ...ARTICLES.map((a) => `/insights/${a.slug}/`), '/contact/', '/privacy-policy/', '/terms-and-conditions/'];
  return paths.map((p) => ({ url: abs(p), lastModified: '2026-12-22' }));
}
