import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts, getSiteSettings } from '@/lib/api';
import SurfaceCalculator from '@/components/SurfaceCalculator';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Wall Panel Calculator — Marble Sheet, PU Stone & Fluted Quantities',
  description:
    'Free wall panel calculator for Nigeria: work out how many marble sheets, fluted panels, PU stone panels or sticker rolls you need — and the cost — in metres, feet or cm.',
  alternates: { canonical: '/calculator' },
  openGraph: {
    title: 'Wall Panel Calculator — How Many Sheets & Panels You Need',
    description: 'Work out exactly how many sheets, panels or rolls your walls need in Nigeria, with cost.',
    url: '/calculator',
    images: [DEFAULT_OG_IMAGE],
  },
};

const faqs = [
  {
    q: 'How many wall panels do I need?',
    a: 'Measure each wall’s width and height, then enter them above. The calculator lays each panel or sheet out the way an installer would and adds a spare allowance, so you get the exact number of marble sheets, fluted panels, PU stone panels or sticker rolls your room needs.',
  },
  {
    q: 'How much do wall panels cost in Nigeria?',
    a: 'Prices depend on the material and size. See our up-to-date guides: PVC wall panel price, PVC marble sheet price, PU stone wall panel price and fluted wall panel price in Nigeria (Lagos). Enter your walls above for a total cost estimate.',
  },
  {
    q: 'What sizes do the sheets and panels come in?',
    a: 'Common sizes are 9ft × 4ft and 8ft × 4ft PVC marble sheets (about 3.3m²), 2ft × 4ft PU stone panels (about 0.74m²) and 2.9m × 16cm fluted panels (about 0.46m²). The calculator already has each product’s real size built in.',
  },
  {
    q: 'Can you supply and install in Lagos?',
    a: 'Yes. We supply across Nigeria and install in Lagos. Message us on WhatsApp with your calculated quantities for a firm quote and installation timeline.',
  },
];

export default async function CalculatorPage() {
  const [settings, products] = await Promise.all([getSiteSettings(), getProducts()]);

  return (
    <div className="bg-brand-bg">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Calculator', url: '/calculator' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="bg-brand-deep pb-14 pt-36 text-white">
        <div className="mx-auto max-w-content px-5">
          <span className="eyebrow">Free Tool</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Wall Panel &amp; Marble Sheet Calculator
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Find out exactly how many marble sheets, fluted panels, PU stone panels or sticker rolls your walls need, and
            what they will cost, before you buy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-14">
        <SurfaceCalculator whatsapp={settings.whatsapp} products={products} />
      </section>

      <section className="bg-white py-16">
        <div className="prose-article mx-auto max-w-3xl px-5">
          <h2>How the calculator counts</h2>
          <p>
            Every product has its real size built in, because the size changes the count. A 9ft x 4ft sheet covers about
            3.3m², a 2ft x 4ft PU stone panel covers about 0.74m² and a 2.9m x 16cm fluted panel covers about 0.46m²,
            so the same wall needs very different quantities of each.
          </p>
          <ul>
            <li>
              <strong>Sheets and boards</strong> are laid out on each wall the way an installer would, upright or sideways,
              whichever uses fewer. The top band and the last column are cut from offcuts, which are shared across walls.
            </li>
            <li>
              <strong>Fluted panels</strong> are fixed upright, so the count is one column per panel width.
            </li>
            <li>
              <strong>Sticker rolls</strong> are counted like wallpaper: wall-height strips, and how many strips each roll
              gives.
            </li>
            <li>
              <strong>Doors and windows</strong> only reduce the count by the whole pieces they actually save.
            </li>
            <li>
              <strong>Spares</strong> are added on top for cuts and breakages. 10% is a safe default; use 15% for walls with
              many sockets or angles.
            </li>
          </ul>
          <p>
            For worked examples and measuring tips, read our{' '}
            <Link href="/articles/wall-panel-quantity-calculator-measure-calculate-and-plan-your-project">
              guide to measuring walls for panels
            </Link>
            . Planning a whole room or building? Start with our{' '}
            <Link href="/articles/why-interior-design-comes-before-execution">interior design process</Link>.
          </p>
        </div>
      </section>

      <section className="bg-brand-bg py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-serif text-2xl font-semibold text-brand-ink sm:text-3xl">
            Wall panel calculator FAQs
          </h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-brand-ink/8 pb-6">
                <dt className="font-semibold text-brand-ink">{item.q}</dt>
                <dd className="mt-2 text-brand-ink/80">{item.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="/articles/pvc-wall-panel-price-in-nigeria-what-shapes-your-project-quote" className="font-semibold text-brand-primary hover:underline">
              PVC wall panel price →
            </Link>
            <Link href="/articles/price-of-marble-sheets-in-nigeria-lagos-2026" className="font-semibold text-brand-primary hover:underline">
              Marble sheet price →
            </Link>
            <Link href="/articles/price-of-pu-stone-wall-panels-in-nigeria-lagos-2026" className="font-semibold text-brand-primary hover:underline">
              PU stone panel price →
            </Link>
            <Link href="/articles/price-of-fluted-wall-panels-in-nigeria-lagos-2026" className="font-semibold text-brand-primary hover:underline">
              Fluted panel price →
            </Link>
            <Link href="/shop" className="font-semibold text-brand-primary hover:underline">
              Shop all products →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
