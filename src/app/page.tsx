import React from 'react';
import { getAllBlogPosts, getTestimonials } from '@/lib/db';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const blogs = await getAllBlogPosts(true);
  const testimonials = await getTestimonials(true);

  return <HomeClient blogs={blogs} testimonials={testimonials} />;
}
