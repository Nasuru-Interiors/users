import type { Metadata } from 'next';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { getArticles, getCategories, getSiteSettings } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { page?: string; category?: string };
}): Promise<Metadata> {
  const s = await getSiteSettings();
  // Paginated pages list different articles, so each one is its own canonical (Google advises
  // against pointing page 2+ at page 1). Category-filtered views still canonicalise to /articles.
  const page = Math.max(1, parseInt(searchParams.page || '1', 10) || 1);
  const canonical = page > 1 && !searchParams.category ? `/articles?page=${page}` : '/articles';
  const title = `Interior Design Articles & Decor Guides${page > 1 ? ` (Page ${page})` : ''}`;
  return {
    title,
    description: `Interior decor ideas, buying guides and styling tips for curtains, wallpapers, wall panels, flooring and lighting from ${s.business_name}.`,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${s.business_name}`,
      description: 'Interior decor ideas, buying guides and styling tips.',
      url: canonical,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: { page?: string; category?: string };
}) {
  const page = Math.max(1, parseInt(searchParams.page || '1', 10));
  const category = searchParams.category;
  const [data, categories] = await Promise.all([
    getArticles(page, 9, false, category),
    getCategories(),
  ]);
  const qs = (p: number) => `/articles?page=${p}${category ? `&category=${category}` : ''}`;

  return (
    <div className="bg-brand-bg">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', url: '/' }, { name: 'Articles', url: '/articles' }])} />

      {/* Page header (blue band; sits under the transparent header) */}
      <section className="relative overflow-hidden bg-brand-deep pb-20 pt-36 text-center text-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 130% at 50% 0%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 55%)',
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5">
          <span className="eyebrow justify-center">Insights & Guides</span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">Interior Design Articles & Decor Guides</h1>
          <p className="mt-4 text-white/80">
            Expert ideas on curtains, wallpapers, wall panels, flooring, lighting and decor styling.
          </p>
          <div className="mt-7 flex justify-center">
            <Link href="/shop" className="btn-gold">
              <ShoppingBag size={18} aria-hidden="true" /> Shop Our Products
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-16">
        {categories.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/articles"
              className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                !category
                  ? 'border-brand-primary bg-brand-primary text-white'
                  : 'border-brand-ink/15 text-brand-ink hover:border-brand-primary hover:text-brand-primary'
              }`}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/articles?category=${c.slug}`}
                className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                  category === c.slug
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : 'border-brand-ink/15 text-brand-ink hover:border-brand-primary hover:text-brand-primary'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}

        {data.items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-brand-ink/15 bg-white py-24 text-center">
            <p className="font-serif text-xl font-semibold text-brand-ink">No articles published yet</p>
            <p className="mt-2 text-sm text-brand-muted">Check back soon for decor tips and guides.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>

            {data.totalPages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-4">
                {page > 1 && (
                  <Link href={qs(page - 1)} className="btn-ghost">
                    ← Previous
                  </Link>
                )}
                <span className="text-sm font-medium text-brand-muted">
                  Page {page} of {data.totalPages}
                </span>
                {page < data.totalPages && (
                  <Link href={qs(page + 1)} className="btn-ghost">
                    Next →
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
