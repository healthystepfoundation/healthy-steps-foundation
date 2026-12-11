'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface GalleryNavItem {
  id: string;
  /** Short date, e.g. "21 Nov". */
  date: string;
  place: string;
}

interface GalleryNavProps {
  items: GalleryNavItem[];
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * A small floating switcher that appears while the visitor is among the
 * outreach chapters, shows which one they are in, and jumps between them.
 *
 * Laptops see every outreach in one row. Phones see one at a time with ‹ ›
 * (nothing on the page may scroll sideways), sized to leave room for the
 * back-to-top button in the bottom-right corner.
 */
export default function GalleryNav({ items }: GalleryNavProps): React.JSX.Element | null {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;

    function measure(): void {
      frame = 0;
      const sections = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);
      if (sections.length === 0) return;

      const line = window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);

      const first = sections[0].getBoundingClientRect();
      const last = sections[sections.length - 1].getBoundingClientRect();
      setShown(first.top < window.innerHeight * 0.5 && last.bottom > window.innerHeight * 0.65);
    }

    function onScroll(): void {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return (): void => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  if (items.length < 2) return null;

  const current = items[active];
  const prev = items[active - 1];
  const next = items[active + 1];

  return (
    <AnimatePresence>
      {shown && (
        <motion.nav
          aria-label="Jump to an outreach"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.16, ease: EASE_OUT } }}
          className="fixed bottom-5 left-4 right-[5.5rem] z-40 sm:bottom-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
        >
          {/* Phones and tablets: one outreach at a time */}
          <div className="flex items-center gap-1 rounded-full bg-forest-green-900 p-1 text-white shadow-float ring-1 ring-white/10 lg:hidden">
            <a
              href={prev ? `#${prev.id}` : undefined}
              aria-label={prev ? `Previous outreach: ${prev.place}` : undefined}
              aria-disabled={!prev}
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color,scale] duration-150',
                prev ? 'hover:bg-white/10 active:scale-[0.94]' : 'pointer-events-none opacity-30',
              )}
            >
              <ChevronLeft size={20} />
            </a>
            {/* Date over place, so even "Humble Vessel Medical Center" fits a 360px phone uncut */}
            <p className="flex min-w-0 flex-1 flex-col items-center text-center sm:min-w-56" aria-live="polite">
              <span className="text-xs leading-tight font-semibold tabular-nums text-amber-300">{current.date}</span>
              <span className="text-[13px] leading-tight font-medium">{current.place}</span>
            </p>
            <a
              href={next ? `#${next.id}` : undefined}
              aria-label={next ? `Next outreach: ${next.place}` : undefined}
              aria-disabled={!next}
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color,scale] duration-150',
                next ? 'hover:bg-white/10 active:scale-[0.94]' : 'pointer-events-none opacity-30',
              )}
            >
              <ChevronRight size={20} />
            </a>
          </div>

          {/* Laptops: every outreach, the current one highlighted */}
          <ul className="hidden items-center gap-1 rounded-full bg-forest-green-900 p-1 shadow-float ring-1 ring-white/10 lg:flex">
            {items.map((item, i) => (
              <li key={item.id} className="relative">
                {i === active && (
                  <motion.span
                    layoutId="gallery-nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.12]"
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  />
                )}
                <a
                  href={`#${item.id}`}
                  aria-current={i === active ? 'location' : undefined}
                  className={cn(
                    'relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm whitespace-nowrap transition-colors duration-200',
                    i === active ? 'text-white' : 'text-white/60 hover:text-white',
                  )}
                >
                  <span className={cn('font-semibold tabular-nums', i === active ? 'text-amber-300' : '')}>
                    {item.date}
                  </span>
                  <span className="font-medium">{item.place}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
