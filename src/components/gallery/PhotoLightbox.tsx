'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image, { getImageProps } from 'next/image';
import { preload } from 'react-dom';
import { AnimatePresence, motion, type PanInfo, type Variants } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Link2, Share2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MediaValue } from '@/lib/cms/types';

interface PhotoLightboxProps {
  photos: MediaValue[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  /** The chapter's section id, used to build a link to one photo. */
  chapterId: string;
  chapterTitle: string;
}

/** A drag past this many pixels, or a flick faster than SWIPE_VELOCITY, changes photo. */
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

/** `#photo-outreach-3-5` → photo 5 of the chapter whose id is `outreach-3`. */
export function photoHash(chapterId: string, index: number): string {
  return `#photo-${chapterId}-${index + 1}`;
}

const slide: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.32, ease: EASE_OUT } },
  exit: (direction: number) => ({ opacity: 0, x: direction * -48, transition: { duration: 0.2, ease: EASE_OUT } }),
};

/**
 * Full-screen viewer for one outreach's photos.
 *
 * - Shows each photo uncropped; previous/next by button, arrow key, swipe or flick.
 * - Each photo has its own URL (`#photo-<chapter>-<n>`), so a visitor can share it,
 *   and the phone's Back button closes the viewer instead of leaving the page.
 * - The neighbouring photos are preloaded, so stepping through never waits.
 * - Focus stays inside while open and returns to the tapped tile on close.
 */
export default function PhotoLightbox({
  photos,
  index,
  onChange,
  chapterId,
  chapterTitle,
}: PhotoLightboxProps): React.JSX.Element {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState(1);
  // Which photo's link was just copied; the confirmation belongs to that photo only
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const open = index !== null;
  const count = photos.length;

  const go = useCallback(
    (next: number): void => {
      if (index === null || next === index) return;
      setDirection(next > index ? 1 : -1);
      onChange(next);
    },
    [index, onChange],
  );

  const step = useCallback(
    (delta: number): void => {
      if (index === null) return;
      setDirection(delta);
      onChange((index + delta + count) % count);
    },
    [index, count, onChange],
  );

  /** Close through history when we added an entry, so Back and the X behave the same. */
  const close = useCallback((): void => {
    const state = window.history.state as { hsfPhoto?: boolean } | null;
    if (state?.hsfPhoto) window.history.back();
    else onChange(null);
  }, [onChange]);

  // Keep the URL in step with the open photo
  useEffect(() => {
    if (index === null) return;
    const url = `${window.location.pathname}${window.location.search}${photoHash(chapterId, index)}`;
    const state = window.history.state as Record<string, unknown> | null;
    if (state?.hsfPhoto) {
      window.history.replaceState({ ...state, hsfPhoto: true }, '', url);
    } else {
      // Opened from a shared link: drop the hash from the entry underneath, so
      // Back returns to the plain gallery rather than reopening this photo.
      if (window.location.hash.startsWith('#photo-')) {
        window.history.replaceState(state, '', `${window.location.pathname}${window.location.search}`);
      }
      window.history.pushState({ ...(window.history.state as object | null), hsfPhoto: true }, '', url);
    }
  }, [index, chapterId]);

  // Back button (or swipe-back gesture) closes the viewer
  useEffect(() => {
    if (!open) return;
    function onPopState(): void {
      const state = window.history.state as { hsfPhoto?: boolean } | null;
      if (!state?.hsfPhoto) onChange(null);
    }
    window.addEventListener('popstate', onPopState);
    return (): void => window.removeEventListener('popstate', onPopState);
  }, [open, onChange]);

  // Keyboard, scroll lock and focus handling while open
  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowRight') step(1);
      else if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'Tab' && dialogRef.current) {
        // Keep Tab inside the viewer
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return (): void => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      returnFocusRef.current?.focus({ preventScroll: true });
    };
  }, [open, step, close]);

  // Warm the browser cache with the photos either side of the open one
  useEffect(() => {
    if (index === null || count < 2) return;
    for (const offset of [1, -1]) {
      const neighbour = photos[(index + offset + count) % count];
      const { props } = getImageProps({ src: neighbour.src, alt: '', fill: true, sizes: '100vw' });
      preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes });
    }
  }, [index, count, photos]);

  // Keep the active thumbnail in view
  useEffect(() => {
    if (index === null) return;
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const target = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
  }, [index]);

  async function share(): Promise<void> {
    if (index === null) return;
    const url = `${window.location.origin}${window.location.pathname}${photoHash(chapterId, index)}`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: chapterTitle, text: photos[index].alt, url });
      } catch {
        // The visitor closed the share sheet; nothing to do
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 2400);
    } catch {
      // Clipboard blocked (e.g. an in-app browser); the URL bar already holds the link
    }
  }

  function handleDragEnd(_: unknown, info: PanInfo): void {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) step(1);
    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) step(-1);
  }

  const photo = index === null ? null : photos[index];
  const copied = copiedIndex !== null && copiedIndex === index;
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          ref={dialogRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
          onClick={close}
          className="fixed inset-0 z-[100] flex flex-col bg-forest-green-900"
          role="dialog"
          aria-modal="true"
          aria-label={`${chapterTitle}: photo ${index + 1} of ${count}`}
        >
          {/* Top bar: counter, outreach name, share, close */}
          <div
            className="flex items-center gap-3 px-4 py-3 sm:px-6 sm:py-4"
            onClick={(event): void => event.stopPropagation()}
          >
            <p className="shrink-0 text-sm font-semibold tabular-nums text-white" aria-live="polite">
              {index + 1}
              <span className="text-white/50"> / {count}</span>
            </p>
            <p className="hidden min-w-0 flex-1 truncate text-sm text-white/60 sm:block">{chapterTitle}</p>
            <span className="flex-1 sm:hidden" />
            <button
              type="button"
              onClick={(): void => void share()}
              className="flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 active:scale-[0.97]"
            >
              {copied ? <Check size={18} /> : canShare ? <Share2 size={18} /> : <Link2 size={18} />}
              <span aria-live="polite">{copied ? 'Link copied' : canShare ? 'Share' : 'Copy link'}</span>
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-[0.97]"
            >
              <X size={22} />
            </button>
          </div>

          {/* The photo: swipe or flick sideways on a phone */}
          <div className="relative flex-1 overflow-hidden px-4 sm:px-20">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={photo.src}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                drag={count > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={handleDragEnd}
                onClick={(event): void => event.stopPropagation()}
                className="absolute inset-y-0 right-4 left-4 cursor-grab touch-pan-y active:cursor-grabbing sm:right-20 sm:left-20"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  className="pointer-events-none object-contain select-none"
                  sizes="100vw"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event): void => {
                    event.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-[0.97] sm:flex"
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  type="button"
                  onClick={(event): void => {
                    event.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-[0.97] sm:flex"
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}
          </div>

          {/* Caption, then (on larger screens) a strip of every photo in this outreach */}
          <div onClick={(event): void => event.stopPropagation()} className="px-4 pt-4 pb-5 sm:px-6">
            <p className="mx-auto min-h-[2.75rem] max-w-2xl text-center text-sm leading-relaxed text-white/80">
              {photo.alt}
              {count > 1 && <span className="mt-1 block text-xs text-white/50 sm:hidden">Swipe for more</span>}
            </p>

            {count > 1 && (
              <div
                ref={thumbsRef}
                className="relative mx-auto mt-4 hidden max-w-4xl gap-2 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] sm:flex [&::-webkit-scrollbar]:hidden"
              >
                {photos.map((thumb, i) => (
                  <button
                    key={`${thumb.src}-${i}`}
                    type="button"
                    onClick={(): void => go(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className={cn(
                      'relative h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-200',
                      i === index ? 'opacity-100 ring-2 ring-amber-400' : 'opacity-45 hover:opacity-80',
                    )}
                  >
                    <Image src={thumb.src} alt="" fill className="object-cover" sizes="56px" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
