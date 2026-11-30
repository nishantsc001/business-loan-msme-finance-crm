import { NextRequest, NextResponse } from 'next/server';
import { getAllBlogPosts, saveBlogPost } from '@/lib/db';

export async function GET() {
  try {
    const posts = await getAllBlogPosts(false);
    return NextResponse.json({ success: true, posts });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const post = await saveBlogPost({
      ...body,
      id: body.id || `BLOG-${Date.now()}`,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      publishedAt: body.publishedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save blog post' }, { status: 500 });
  }
}
