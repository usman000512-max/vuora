import type { Metadata } from 'next';
import { SITE } from './site';

export const abs = (path: string) => new URL(path, SITE.url).toString();

export function meta({ title, description, path, image = 'home', article }: { title: string; description: string; path: string; image?: string; article?: string }): Metadata {
  const img = { url: `/og/${image}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, locale: 'en_IN', images: [img], ...(article ? { type: 'article', publishedTime: article } : { type: 'website' }) },
    twitter: { card: 'summary_large_image', title, description, images: [img.url] },
  };
}

const ORG = { '@id': abs('/#organization') };

export const orgLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  ...ORG,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: abs('/'),
  logo: abs('/logo.png'),
  image: abs('/og/home.jpg'),
  slogan: SITE.tagline,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phoneLink,
  ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.href) } : {}),
};

export const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: abs('/'), inLanguage: 'en', publisher: ORG };

export const crumbsLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const serviceLd = (name: string, description: string, path: string) => ({ '@context': 'https://schema.org', '@type': 'Service', name, description, url: abs(path), serviceType: name, provider: ORG });

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const articleLd = (a: { title: string; metaDescription: string; date: string; slug: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.metaDescription,
  datePublished: a.date,
  dateModified: a.date,
  image: abs(`/og/${a.slug}.jpg`),
  mainEntityOfPage: abs(`/insights/${a.slug}/`),
  author: { '@type': 'Organization', name: SITE.name, url: abs('/about/') },
  publisher: ORG,
});

export const workLd = (p: { name: string; title: string; metaDescription: string; slug: string }) => ({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, about: p.name, description: p.metaDescription, url: abs(`/work/${p.slug}/`), image: abs(`/og/${p.slug}.jpg`), creator: ORG });
