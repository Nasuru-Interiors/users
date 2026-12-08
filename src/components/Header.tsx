'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { SiteSettings } from '@/lib/types';
import { formatBusinessName } from '@/lib/format';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Articles', href: '/articles' },
  { label: 'Calculator', href: '/calculator' },
  { label: 'About Us', href: '/about' },
];

export default function Header({ settings }: { settings: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { first: firstPart, second: secondPart } = formatBusinessName(settings.business_name);

  useEffect(() => {
    // rAF-throttle the scroll handler so it never blocks the main thread (INP).
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'border-b border-brand-ink/10 bg-brand-bg/90 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          {settings.logo_url ? (
            <div className="relative h-10 w-40">
              <Image
                src={settings.logo_url}
                alt={settings.business_name}
                fill
                sizes="160px"
                priority
                className="object-contain object-left"
              />
            </div>
          ) : (
            <span
              className={`font-serif text-xl font-semibold leading-none tracking-tight transition-colors ${
                solid ? 'text-brand-primary' : 'text-white'
              }`}
            >
              {firstPart}
              {secondPart && <span className="text-brand-gold"> {secondPart}</span>}
            </span>
          )}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`group relative text-sm font-semibold transition-colors ${
                solid ? 'text-brand-ink hover:text-brand-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-brand-gold transition-transform duration-300 ${
                  isActive(item.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </Link>
          ))}
          <Link href="/about" className="btn-gold px-6 py-2.5">
            Get a Quote
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <div className={`space-y-1.5 ${solid ? 'text-brand-ink' : 'text-white'}`}>
            <span className={`block h-0.5 w-6 bg-current transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-current transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-brand-ink/10 bg-brand-bg px-5 py-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? 'bg-brand-primary/10 text-brand-primary'
                  : 'text-brand-ink hover:bg-brand-ink/5'
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/about" className="btn-gold mt-2 w-full" onClick={() => setOpen(false)}>
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
