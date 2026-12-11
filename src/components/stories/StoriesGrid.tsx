'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import FadeUp from '@/components/ui/FadeUp';
import type { Testimonial } from '@/types';

interface StoriesGridProps {
  testimonials: Testimonial[];
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function StoriesGrid({ testimonials }: StoriesGridProps): React.JSX.Element {
  const [selected, setSelected] = useState<Testimonial | null>(null);

  useEffect(() => {
    if (!selected) return;
    function onKey(e: KeyboardEvent): void {
      if (e.key === 'Escape') setSelected(null);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  return (
    <>
      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 ${
          testimonials.length > 2 ? 'xl:grid-cols-3' : ''
        }`}
      >
        {testimonials.map((t, i) => (
          <FadeUp key={t.id} delay={i * 0.06} className="h-full">
            <article className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-10">
              <span
                aria-hidden="true"
                className="block font-serif text-6xl leading-[0.6] font-black text-amber-500 select-none"
              >
                &ldquo;
              </span>

              {/* Quote — clamped; the full story opens below */}
              <blockquote className="mt-5 flex-1">
                <p className="line-clamp-5 font-serif text-lg leading-relaxed whitespace-pre-line text-warm-gray-800">
                  {t.quote}
                </p>
              </blockquote>

              <button
                type="button"
                onClick={() => setSelected(t)}
                className="group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-base font-semibold text-forest-green-700 transition-colors hover:text-forest-green-800"
              >
                Read story
                <span className="inline-block transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </button>

              {/* Attribution */}
              <div className="mt-6 flex items-center gap-4 border-t border-warm-gray-200 pt-6">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-green-700 font-serif text-base font-bold text-white"
                  aria-hidden="true"
                >
                  {getInitials(t.name)}
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-lg font-bold text-warm-gray-900">{t.name}</p>
                  {t.location && <p className="text-sm text-warm-gray-600">{t.location}</p>}
                </div>
                {t.program && (
                  <span className="ml-auto shrink-0 rounded-full bg-forest-green-50 px-3 py-1 text-sm font-semibold text-forest-green-700">
                    {t.program}
                  </span>
                )}
              </div>
            </article>
          </FadeUp>
        ))}
      </div>

      {/* Story modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelected(null)}
              aria-hidden="true"
            />

            {/* Modal card */}
            <motion.div
              className="relative flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-float"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: 'spring', damping: 28, stiffness: 320, delay: 0.05 },
              }}
              exit={{ opacity: 0, y: 30, scale: 0.95, transition: { duration: 0.2 } }}
              role="dialog"
              aria-modal="true"
              aria-label={`Story from ${selected.name}`}
            >
              {/* Header */}
              <div className="relative shrink-0 bg-forest-green-900 px-8 pt-8 pb-8 text-white sm:px-10">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                  aria-label="Close"
                >
                  <X size={20} className="text-white/80" />
                </button>

                <div className="flex items-center gap-4 pr-10">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-green-600 font-serif text-lg font-bold text-white"
                    aria-hidden="true"
                  >
                    {getInitials(selected.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-xl font-bold">{selected.name}</p>
                    {selected.location && (
                      <p className="text-sm text-forest-green-200">{selected.location}</p>
                    )}
                    {selected.program && (
                      <span className="mt-1.5 inline-block rounded-full bg-white/10 px-3 py-0.5 text-sm font-semibold text-amber-300">
                        {selected.program}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Story content — scrolls inside the card for long letters */}
              <div className="overflow-y-auto px-8 py-8 sm:px-10 sm:py-10">
                <span
                  aria-hidden="true"
                  className="block font-serif text-6xl leading-[0.6] font-black text-amber-500 select-none"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-5">
                  <p className="font-serif text-lg leading-[1.8] whitespace-pre-line text-warm-gray-800">
                    {selected.quote}
                  </p>
                </blockquote>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
