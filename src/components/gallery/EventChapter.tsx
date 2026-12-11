'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Camera, MapPin, Play } from 'lucide-react';
import FadeUp from '@/components/ui/FadeUp';
import Button from '@/components/ui/Button';
import PhotoLightbox from '@/components/gallery/PhotoLightbox';
import { cn } from '@/lib/utils';
import type { MediaValue } from '@/lib/cms/types';

/**
 * Photos visible before "Show all". The first is a large 2×2 feature tile, so
 * nine photos fill whole rows at every width: 2 columns (feature + 4 rows of 2),
 * 3 columns (feature + 2 beside it + 2 rows of 3) and 4 columns (feature + 4
 * beside it + 1 row of 4).
 */
const INITIAL_PHOTOS = 9;
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface DateParts {
  day: string;
  monthYear: string;
  weekday: string;
}

/**
 * "2026-10-10" → { day: "10", monthYear: "October 2026", weekday: "Saturday" }.
 * Parsed by hand rather than with toLocaleDateString so the server and the
 * browser can never disagree (a hydration mismatch) or shift it by a timezone.
 */
function dateParts(iso: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  if (Number.isNaN(date.getTime())) return null;
  return {
    day: String(Number(day)),
    monthYear: `${MONTHS[date.getUTCMonth()]} ${year}`,
    weekday: WEEKDAYS[date.getUTCDay()],
  };
}

const tile: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: (i % INITIAL_PHOTOS) * 0.04, ease: EASE_OUT },
  }),
};

export interface EventChapterProps {
  id: string;
  title: string;
  date: string;
  place: string;
  text: string;
  video: MediaValue;
  poster: MediaValue;
  videoCaption: string;
  photos: MediaValue[];
  tone: 'light' | 'dark';
}

export default function EventChapter({
  id,
  title,
  date,
  place,
  text,
  video,
  poster,
  videoCaption,
  photos,
  tone,
}: EventChapterProps): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);

  const dark = tone === 'dark';
  const parts = dateParts(date);
  const hasVideo = video.src.trim() !== '';
  const visible = showAll ? photos : photos.slice(0, INITIAL_PHOTOS);
  const hidden = photos.length - INITIAL_PHOTOS;

  // A shared link (#photo-<this chapter>-<n>) opens that photo, on arrival and
  // whenever the hash changes to one while the visitor is on the page.
  useEffect(() => {
    function openFromHash(): void {
      const match = new RegExp(`^#photo-${id}-(\\d+)$`).exec(window.location.hash);
      if (!match) return;
      const n = Number(match[1]) - 1;
      if (n < 0 || n >= photos.length) return;
      if (n >= INITIAL_PHOTOS) setShowAll(true);
      setOpenPhoto(n);
    }
    const frame = window.requestAnimationFrame(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    return (): void => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, [id, photos.length]);

  function handlePlay(): void {
    const element = videoRef.current;
    if (!element) return;
    void element.play();
    setPlaying(true);
  }

  function toggleAll(): void {
    const collapsing = showAll;
    setShowAll(!showAll);
    // Collapsing removes rows above the button; bring the grid back into view
    // so the visitor is not left looking at the next chapter.
    if (collapsing && gridRef.current && gridRef.current.getBoundingClientRect().top < 0) {
      gridRef.current.scrollIntoView({ block: 'start' });
    }
  }

  const meta = (
    <p
      className={cn(
        'mt-6 flex items-center gap-2 text-sm',
        dark ? 'text-forest-green-300' : 'text-warm-gray-500',
      )}
    >
      <Camera size={16} className="shrink-0" />
      {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
      {hasVideo && <span aria-hidden="true">·</span>}
      {hasVideo && 'video'}
    </p>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        'scroll-mt-24 px-6 py-20 sm:py-28 lg:py-32',
        dark ? 'bg-forest-green-900 text-white' : 'bg-warm-white',
      )}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Chapter header: when and where on the left; the story (and video) on the right */}
        <div className="mb-12 grid grid-cols-1 gap-8 sm:mb-16 lg:grid-cols-12 lg:gap-16">
          <FadeUp className="lg:col-span-5">
            <div className={cn('mb-6 h-0.5 w-10', dark ? 'bg-amber-400' : 'bg-amber-500')} />

            {parts && (
              <div className="mb-6 flex items-end gap-4">
                <span
                  className={cn(
                    'font-serif text-6xl leading-[0.8] font-black tabular-nums sm:text-7xl',
                    dark ? 'text-amber-400' : 'text-forest-green-600',
                  )}
                >
                  {parts.day}
                </span>
                <span className="flex flex-col gap-0.5 pb-0.5">
                  <span
                    className={cn(
                      'text-sm font-semibold tracking-widest uppercase',
                      dark ? 'text-forest-green-200' : 'text-warm-gray-700',
                    )}
                  >
                    {parts.monthYear}
                  </span>
                  <span className={cn('text-sm', dark ? 'text-forest-green-300' : 'text-warm-gray-500')}>
                    {parts.weekday}
                  </span>
                </span>
              </div>
            )}

            <h2
              id={`${id}-title`}
              className={cn(
                'font-serif text-3xl leading-tight font-bold sm:text-4xl',
                dark ? 'text-white' : 'text-warm-gray-900',
              )}
            >
              {title}
            </h2>

            {place && (
              <p
                className={cn(
                  'mt-4 flex items-center gap-2 text-sm font-medium',
                  dark ? 'text-forest-green-200' : 'text-forest-green-700',
                )}
              >
                <MapPin size={16} className="shrink-0" />
                {place}
              </p>
            )}

            {/* With a video, the story sits under the title and the video takes the right */}
            {hasVideo && text && (
              <p className={cn('mt-6 leading-relaxed', dark ? 'text-forest-green-100' : 'text-warm-gray-600')}>
                {text}
              </p>
            )}
            {hasVideo && meta}
          </FadeUp>

          {hasVideo ? (
            <FadeUp delay={0.1} className="lg:col-span-7 lg:self-center">
              <div
                className={cn(
                  'group relative aspect-video overflow-hidden rounded-2xl bg-black shadow-float',
                  dark ? 'ring-1 ring-white/10' : 'ring-1 ring-warm-gray-200',
                )}
              >
                <video
                  ref={videoRef}
                  src={video.src}
                  poster={poster.src}
                  controls={playing}
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />

                {!playing && (
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label={`Play the video: ${title}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Image
                      src={poster.src}
                      alt={poster.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 640px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-green-900/75 via-forest-green-900/10 to-transparent" />
                    <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-forest-green-900 transition-[background-color,scale] duration-150 group-hover:bg-amber-400 group-active:scale-[0.96] sm:h-20 sm:w-20">
                      <Play size={30} className="ml-1 fill-current" />
                    </span>
                    {videoCaption && (
                      <span className="absolute bottom-4 left-4 z-10 text-left text-sm font-medium text-white sm:bottom-5 sm:left-5">
                        {videoCaption}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </FadeUp>
          ) : (
            (text || photos.length > 0) && (
              <FadeUp delay={0.08} className="lg:col-span-7 lg:self-end">
                {text && (
                  <p
                    className={cn(
                      'max-w-[62ch] text-lg leading-relaxed',
                      dark ? 'text-forest-green-100' : 'text-warm-gray-600',
                    )}
                  >
                    {text}
                  </p>
                )}
                {meta}
              </FadeUp>
            )
          )}
        </div>

        {/* Photo grid: the first photo leads as a large tile; tap any to open it full size */}
        <ul
          ref={gridRef}
          className="grid scroll-mt-28 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5"
        >
          <AnimatePresence initial={false}>
            {visible.map((photo, i) => {
              const feature = i === 0;
              return (
                <motion.li
                  key={`${photo.src}-${i}`}
                  custom={i}
                  variants={tile}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className={feature ? 'col-span-2 row-span-2' : undefined}
                >
                  <button
                    type="button"
                    onClick={(): void => setOpenPhoto(i)}
                    aria-label={`View photo full size: ${photo.alt}`}
                    className={cn(
                      'group relative block aspect-square w-full cursor-pointer overflow-hidden',
                      feature ? 'rounded-2xl' : 'rounded-xl',
                      dark ? 'ring-1 ring-white/10 hover:ring-amber-300/60' : 'shadow-soft hover:shadow-lift',
                      'transition-[box-shadow,scale] duration-300 active:scale-[0.98]',
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                      sizes={
                        feature
                          ? '(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 580px'
                          : '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px'
                      }
                    />
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {hidden > 0 && (
          <div className="mt-10 flex justify-center sm:mt-12">
            <Button
              type="button"
              variant={dark ? 'onDark' : 'outline'}
              onClick={toggleAll}
              aria-expanded={showAll}
            >
              {showAll ? 'Show fewer photos' : `Show all ${photos.length} photos`}
            </Button>
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={photos}
        index={openPhoto}
        onChange={setOpenPhoto}
        chapterId={id}
        chapterTitle={title}
      />
    </section>
  );
}
