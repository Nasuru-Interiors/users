'use client';

import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Review {
  author: string;
  text: string;
  when: string;
}

/**
 * Lightweight testimonial slider — one review at a time, auto-advancing.
 * Built to preserve the site's perfect Lighthouse scores: no third-party
 * library, a single composited transform for motion, prefers-reduced-motion
 * honoured, and every review kept in the DOM so search engines still read them.
 */
export default function ReviewsSlider({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const count = reviews.length;

  useEffect(() => {
    if (count <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onVisibility = () => {
      paused.current = document.visibilityState === 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);
    const timer = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count]);

  if (!count) return null;

  const go = (i: number) => setIndex(((i % count) + count) % count);

  return (
    <div
      className="relative mx-auto max-w-2xl"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocusCapture={() => {
        paused.current = true;
      }}
      onBlurCapture={() => {
        paused.current = false;
      }}
    >
      <div className="overflow-hidden" aria-roledescription="carousel" aria-label="Customer reviews">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {reviews.map((r, i) => (
            <div
              key={r.author}
              className="min-w-full px-1"
              aria-roledescription="slide"
              aria-label={`Review ${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <figure className="flex min-h-[220px] flex-col border border-brand-ink/8 bg-white p-7 text-center shadow-soft sm:min-h-[200px]">
                <span className="mx-auto flex text-[#B8860B]" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star key={s} size={16} fill="currentColor" strokeWidth={1.5} />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-brand-ink">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <span className="block text-sm font-semibold text-brand-ink">{r.author}</span>
                  <span className="block text-xs text-brand-muted">Google review, {r.when}</span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous review"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5">
            {reviews.map((r, i) => (
              // 24px tall tap target around the small visual dot (WCAG target size).
              <button
                key={r.author}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to review ${i + 1}`}
                className="group flex h-6 min-w-6 items-center justify-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-brand-gold' : 'w-2 bg-white/50 group-hover:bg-white'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next review"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
