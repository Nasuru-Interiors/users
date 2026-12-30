import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Phone, ShoppingBag } from 'lucide-react';
import type { HeroSettings, SiteSettings } from '@/lib/types';
import GoogleRating from '@/components/GoogleRating';
import SearchForm from '@/components/SearchForm';
import QuickCalculator from '@/components/QuickCalculator';
import SocialIcons from '@/components/SocialIcons';
import type { Product } from '@/lib/products';

/**
 * Admin-designed hero. With background_type "image" + an image it renders the
 * Cloudinary image under a blue gradient; otherwise it falls back to a rich
 * solid-color background (admin-set background_color / default_hero_color).
 */
export default function Hero({
  hero,
  settings,
  products,
}: {
  hero: HeroSettings;
  settings: SiteSettings;
  products: Product[];
}) {
  const useImage = hero.background_type === 'image' && !!hero.image_url;
  const fallbackColor = hero.background_color || settings.default_hero_color || '#2F5D8C';

  // Contact person + socials: all admin-set (site_settings). The hero contact
  // line uses the contact phone, falling back to the business phone.
  const contactName = (settings.contact_name || '').trim();
  const contactPhone = (settings.contact_phone || settings.phone || '').trim();
  const telHref = contactPhone ? `tel:${contactPhone.replace(/\s+/g, '')}` : null;
  const hasSocials = Boolean(
    settings.whatsapp ||
      settings.facebook_url ||
      settings.instagram_url ||
      settings.youtube_url ||
      settings.tiktok_url,
  );

  return (
    <section
      className="relative overflow-hidden lg:flex lg:min-h-[92vh] lg:items-center"
      style={!useImage ? { backgroundColor: fallbackColor } : undefined}
    >
      {useImage ? (
        <>
          <Image
            src={hero.image_url as string}
            alt={hero.heading}
            fill
            priority
            sizes="100vw"
            // It's the LCP element and sits under a dark overlay, so lower quality is invisible
            // but cuts the download by over half (1440px: 377 KB at q40, 264 KB at q30).
            quality={30}
            // Slow zoom on desktop only: on phones it kept the screen changing for 14s, which
            // pushed Speed Index up, and the hero sits behind the calculator there anyway.
            className="object-cover lg:animate-kenburns"
          />
          {/* blue gradient for legibility + brand warmth */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(105deg, rgba(27,58,92,${0.55 + hero.overlay_opacity * 0.4}) 0%, rgba(27,58,92,${hero.overlay_opacity * 0.6}) 55%, rgba(20,33,47,0.35) 100%)`,
            }}
          />
        </>
      ) : (
        // Subtle radial sheen + gold hairline on the solid-color hero
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 120% at 80% 10%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 45%), linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(20,33,47,0.35) 100%)',
          }}
        />
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-content gap-10 px-5 pb-14 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:py-28">
        {/* Quick calculator: right-hand column on desktop, below the hero text on phones and
            tablets. It stays first in the DOM so keyboard/screen-reader users still reach it
            early; order-last only moves it visually. */}
        <div className="order-last">
          <QuickCalculator whatsapp={settings.whatsapp} products={products} />
        </div>

        {/* No fade-in here: the heading is the phone LCP element, and animating it from
            opacity 0 delayed LCP by the length of the animation. */}
        <div>
          {(contactPhone || hasSocials) && (
            <div className="mb-7 flex flex-col gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-center sm:gap-6">
              {telHref && (
                <a href={telHref} className="group inline-flex items-center gap-3 text-white">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors group-hover:bg-white/20">
                    <Phone size={18} className="text-brand-gold" aria-hidden="true" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs uppercase tracking-wider text-white/60">
                      {contactName ? `Contact ${contactName}` : 'Call us'}
                    </span>
                    <span className="block text-base font-semibold">{contactPhone}</span>
                  </span>
                </a>
              )}
              <SocialIcons settings={settings} />
            </div>
          )}
          <span className="eyebrow mb-5" style={{ color: '#E9C75A' }}>
            Interior Deco Supply
          </span>
          <h1
            className="font-serif text-4xl font-semibold leading-[1.08] sm:text-5xl xl:text-6xl"
            style={{ color: hero.text_color || '#FFFFFF' }}
          >
            {hero.heading}
          </h1>
          {hero.subheading && (
            <p
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: hero.text_color || '#FFFFFF', opacity: 0.9 }}
            >
              {hero.subheading}
            </p>
          )}
          <GoogleRating tone="dark" link className="mt-5" />
          <SearchForm className="mt-7" id="hero-search" />

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {hero.cta_label && (
              <Link href={hero.cta_href || '/about'} className="btn-gold px-8 py-3.5">
                {hero.cta_label}
              </Link>
            )}
            <Link href="/shop" className="btn-outline px-8 py-3.5">
              <ShoppingBag size={18} aria-hidden="true" /> Shop Products
            </Link>
            {hero.secondary_cta_label && (
              <Link href={hero.secondary_cta_href || '/articles'} className="btn-outline px-8 py-3.5">
                {hero.secondary_cta_label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Scroll cue (desktop only; on phones the hero content runs on into the page) */}
      <div className="absolute inset-x-0 bottom-7 z-10 hidden justify-center lg:flex">
        <ChevronDown size={26} className="animate-bounce text-white/70" />
      </div>

      {/* Gold hairline at the base of the hero */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent" />
    </section>
  );
}
