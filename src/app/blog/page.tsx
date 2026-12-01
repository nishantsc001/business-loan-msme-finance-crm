import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight, BookOpen, Building2 } from 'lucide-react';
import { getAllBlogPosts } from '@/lib/db';
import { COMPANY_CONFIG } from '@/lib/config';
import { T } from '@/components/BilingualText';

export const metadata: Metadata = {
  title: `Business Finance Guides & MSME Insights | ${COMPANY_CONFIG.name}`,
  description: `Practical guides on MSME loans, eligibility, documentation, and business loan structures for entrepreneurs in Bihar.`,
};

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts(true);

  return (
    <div className="flex flex-col">
      <section className="bg-brand-950 text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
              <T en="Knowledge Hub" hi="ज्ञान एवं गाइड्स" />
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              <T en="Bihar MSME Business Finance Guides" hi="बिहार MSME बिज़नेस फाइनेंस गाइड्स" />
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              <T
                en="In-depth articles to help enterprise owners, factory operators, and traders navigate institutional loan documentation, banking ratios, and credit underwriting."
                hi="उद्यमियों, मिल मालिकों और व्यापारियों को लोन दस्तावेज़, बैंकिंग रेशियो और पात्रता समझने में मदद करने वाले उपयोगी लेख।"
              />
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                {post.coverImage && (
                  <div className="h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-7">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded-lg">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3" /> {post.readTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-brand-900 hover:text-accent-600 transition-colors mb-3">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {post.summary}
                  </p>
                </div>

                <div className="p-7 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-[11px] text-slate-400">By {post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
