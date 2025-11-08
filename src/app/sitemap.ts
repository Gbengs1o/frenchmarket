import { MetadataRoute } from 'next';
import { getBooks, getBlogPosts } from '@/lib/data';

const BASE_URL = 'https://innovating-journey-pact.web.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  // Static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'yearly', priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/shop`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms-of-service`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Dynamic book pages
  const books = await getBooks();
  const bookRoutes = books.map(book => ({
    url: `${BASE_URL}/shop/${book.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as 'weekly',
    priority: 0.8,
  }));

  // Dynamic blog post pages
  const posts = await getBlogPosts();
  const postRoutes = posts.map(post => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...bookRoutes, ...postRoutes];
}
