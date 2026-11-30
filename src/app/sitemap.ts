import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://pragatifinance.in';
  const blogs = await getAllBlogPosts(true);

  const staticPages = [
    '',
    '/business-loan',
    '/unsecured-business-loan',
    '/secured-business-loan',
    '/msme-loan',
    '/loan-against-property',
    '/emi-calculator',
    '/apply',
    '/about-us',
    '/contact',
    '/blog',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
    '/grievance-redressal',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const blogPages = blogs.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
