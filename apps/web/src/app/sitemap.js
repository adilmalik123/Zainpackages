import { absoluteUrl } from '@/lib/seo';

export default function sitemap() {
  const routes = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/custom-packaging', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/graphic-design', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/order', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/quote', changeFrequency: 'weekly', priority: 0.75 },
    { path: '/printing-services', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/tissue-box-production', changeFrequency: 'weekly', priority: 0.9 },
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
