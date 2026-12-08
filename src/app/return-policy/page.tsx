import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteSettings } from '@/lib/api';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd } from '@/lib/seo';
import { formatAddress } from '@/lib/format';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const businessName = s.business_name || 'Nasuru Interiors';

  return {
    title: 'Return & Refund Policy',
    description: `Read ${businessName}'s return, exchange, and refund policy for wall panels, wallpapers, flooring, lighting, and interior decor supplies.`,
    alternates: { canonical: '/return-policy' },
    openGraph: {
      title: `Return & Refund Policy | ${businessName}`,
      description: `Clear return, exchange, and damaged-item replacement guidelines for orders from ${businessName}.`,
      url: '/return-policy',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function ReturnPolicyPage() {
  const settings = await getSiteSettings();
  const businessName = settings.business_name || 'Nasuru Interiors';
  const displayAddress = formatAddress(settings);
  const whatsappDigits = settings.whatsapp ? settings.whatsapp.replace(/\D/g, '') : '';

  return (
    <div className="bg-brand-bg">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Return Policy', url: '/return-policy' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-deep pb-20 pt-36 text-center text-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 130% at 50% 0%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 55%)',
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5">
          <span className="eyebrow justify-center">Store Policy</span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Return &amp; Refund Policy
          </h1>
          <p className="mt-4 text-white/80">
            Clear guidelines on returns, exchanges, and damaged-item replacements at {businessName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="space-y-8">
          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              1. Return Eligibility &amp; Window
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              We want you to be completely satisfied with your interior decor supplies. Eligible
              items purchased from {businessName} may be returned or exchanged within{' '}
              <strong className="font-semibold text-brand-ink">7 days</strong> of delivery or
              showroom pickup, provided they meet all of the following conditions:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>Items are unused, uncut, uninstalled, and in the same condition received.</li>
              <li>Original packaging, protective films, labels, and accessories are intact.</li>
              <li>You provide the original invoice, receipt, or order reference number.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              2. Non-Returnable Items
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Due to the nature of interior finishing materials, the following items cannot be
              returned unless they arrive damaged or defective:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>
                Custom-cut, trimmed, or made-to-order materials (including custom curtains, blinds,
                or panels cut to project dimensions).
              </li>
              <li>
                Opened or partially used consumables such as adhesives, silicones, sealants,
                grouts, or primers.
              </li>
              <li>
                Wall panels, marble sheets, or flooring that have been installed, glued, or altered
                after delivery.
              </li>
              <li>Clearance, promotional, or final-sale items marked as non-returnable.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              3. Damaged, Defective, or Incorrect Items
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Please inspect all panels, sheets, lighting, and accessories upon delivery or pickup.
              If an item arrives damaged, defective, or different from what you ordered:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>
                Notify us within <strong className="font-semibold text-brand-ink">48 hours</strong>{' '}
                of receiving your order.
              </li>
              <li>
                Share clear photos or a short video of the issue along with your invoice or order
                reference.
              </li>
              <li>
                Once verified, we will arrange a free replacement, exchange, or full refund at no
                extra delivery cost to you.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              4. How to Initiate a Return
            </h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-brand-muted">
              <li>
                Contact our support team via phone, email, or WhatsApp with your invoice number and
                the reason for the return.
              </li>
              <li>
                Our team will confirm eligibility and provide return drop-off or pickup
                instructions.
              </li>
              <li>
                For non-defective returns (such as excess quantities or change of mind), the
                customer is responsible for return transport or courier fees.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              5. Inspections, Exchanges &amp; Refunds
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Returned items are inspected within{' '}
              <strong className="font-semibold text-brand-ink">2 to 3 business days</strong> of
              receipt. Once approved, you may choose an exchange, store credit, or a refund to your
              original payment method. Approved refunds are processed within{' '}
              <strong className="font-semibold text-brand-ink">5 to 7 business days</strong>.
            </p>
            <p className="mt-3 text-sm text-brand-muted">
              Tip: Not sure how many panels or sheets your project needs? Try our{' '}
              <Link href="/calculator" className="font-medium text-brand-primary underline hover:text-brand-deep">
                Wall Panel Calculator
              </Link>{' '}
              before ordering to avoid excess quantities.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-content px-5">
          <div className="mb-10 text-center">
            <span className="eyebrow justify-center">Need Help?</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              Contact {businessName} Support
            </h2>
          </div>
          <div className="grid gap-6 text-center sm:grid-cols-3">
            {settings.phone && (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">Call Us</h3>
                <a
                  href={`tel:${settings.phone}`}
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  {settings.phone}
                </a>
              </div>
            )}
            {settings.email && (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">Email</h3>
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  {settings.email}
                </a>
              </div>
            )}
            {whatsappDigits ? (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">WhatsApp</h3>
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  Message Support
                </a>
              </div>
            ) : (
              displayAddress && (
                <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                  <h3 className="font-serif text-lg font-semibold text-brand-primary">Visit Us</h3>
                  <p className="mt-2 text-brand-muted">{displayAddress}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
