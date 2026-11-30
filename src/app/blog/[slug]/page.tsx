import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Calendar, ArrowLeft, ArrowRight, User, Share2 } from 'lucide-react';
import { getBlogPostBySlug, getAllBlogPosts } from '@/lib/db';
import { COMPANY_CONFIG } from '@/lib/config';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return {
    title: `${post.seoTitle || post.title} | ${COMPANY_CONFIG.name}`,
    description: post.seoDescription || post.summary,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <article className="py-14 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all guides</span>
        </Link>

        {/* Post Header */}
        <div className="space-y-4 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-accent-700 bg-accent-50 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> {post.readTimeMinutes} min read
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">
              {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-2 pt-2 text-xs text-slate-600">
            <User className="w-4 h-4 text-accent-600" />
            <span className="font-medium">Written by {post.author}</span>
          </div>
        </div>

        {/* Summary Callout */}
        <div className="my-8 p-6 bg-slate-50 rounded-2xl border-l-4 border-accent-600 text-slate-700 text-sm italic leading-relaxed">
          {post.summary}
        </div>

        {/* Body Content */}
        <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-5">
          {post.content.split('\n\n').map((block, idx) => {
            const trimmed = block.trim();
            if (trimmed.startsWith('### ')) {
              return (
                <h3 key={idx} className="text-xl font-bold text-brand-900 pt-4">
                  {trimmed.replace('### ', '')}
                </h3>
              );
            }
            if (trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
              return (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl my-2 text-sm leading-relaxed whitespace-pre-line border border-slate-100">
                  {trimmed}
                </div>
              );
            }
            return <p key={idx}>{trimmed}</p>;
          })}
        </div>

        {/* CTA Box */}
        <div className="mt-14 p-8 rounded-3xl bg-brand-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-lg font-bold text-white">Need Business Funding in Bihar?</h3>
            <p className="text-xs text-slate-300 mt-1">Explore loan options from ₹10 Lakh to ₹1 Crore with associated institutional lenders.</p>
          </div>
          <Link
            href="/apply"
            className="px-6 py-3 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shrink-0 shadow-md transition-colors"
          >
            Apply Online Now
          </Link>
        </div>
      </div>
    </article>
  );
}
