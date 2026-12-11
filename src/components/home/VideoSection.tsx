'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Play, X } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { sectionHidden } from '@/lib/cms/merge';
import { cn } from '@/lib/utils';
import type { HomeContent } from '@/lib/cms/pages/home';
import type { MediaValue } from '@/lib/cms/types';

const galleryContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const galleryItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function VideoSection({ content }: { content: HomeContent }): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [lightbox, setLightbox] = useState<MediaValue | null>(null);

  // Escape closes the enlarged photo
  useEffect(() => {
    if (!lightbox) return;
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') setLightbox(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return (): void => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  function handlePlay(): void {
    const video = videoRef.current;
    if (!video) return;
    void video.play();
    setPlaying(true);
  }

  // Staff can remove either half of this section in the editor; the page
  // itself only skips the whole section when both are removed.
  // An outreach without a video leaves the field empty; the video tile then
  // gives way and the first photo takes the large 2×2 slot with the caption.
  const showVideo = !sectionHidden(content, 'video') && content.videoFile.src.trim() !== '';
  const showGallery = !sectionHidden(content, 'gallery');

  const photos = showGallery
    ? content.galleryPhotos
        .map((entry) => entry.photo as MediaValue | undefined)
        .filter((photo): photo is MediaValue => Boolean(photo?.src))
    : [];
  // Cells used by the large lead tile (the video, or else the first photo)
  const leadIsPhoto = !showVideo && photos.length > 1;
  const lead = showVideo || leadIsPhoto ? 4 : 0;
  const cellsLg = lead + photos.length - (leadIsPhoto ? 1 : 0);
  const cellsSm = cellsLg;
  // How many columns the last photo must span to finish its row (1 = none)
  const fillLg = cellsLg % 4 === 0 ? 1 : 4 - (cellsLg % 4) + 1;
  const fillSm = cellsSm % 2 === 0 ? 1 : 2;
  const lgSpan: Record<number, string> = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' };

  return (
    <section className="bg-forest-green-900 px-6 py-24 sm:py-32 lg:py-36">
      <div className="container mx-auto max-w-7xl">
        {/* The former eyebrow is the heading here; the old heading sits under
            it in the same serif, regular weight, a step smaller. */}
        <SectionHeading
          title={content.videoEyebrow}
          lead={
            <>
              <span className="block font-serif text-xl leading-snug font-normal text-white/90 sm:text-2xl">
                {content.videoTitle}
              </span>
              <span className="mt-3 block">{content.eventLead}</span>
            </>
          }
          tone="dark"
          className="mb-14 max-w-3xl"
        />

        {/* One mosaic: the video is the large tile, photos fill in around it */}
        <motion.div
          variants={galleryContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4"
        >
          {/* Video tile — the large lead tile of the mosaic */}
          {showVideo && (
          <motion.div
            variants={galleryItem}
            className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl shadow-float ring-1 ring-white/10"
          >
          <video
            ref={videoRef}
            src={content.videoFile.src}
            poster={content.videoPoster.src}
            controls={playing}
            playsInline
            preload="none"
            className="h-full w-full bg-black object-cover"
            onPause={(): void => setPlaying(true)}
          />

          {/* Poster overlay with play button (hidden once playing starts) */}
          {!playing && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play the Healthy Steps Foundation outreach video"
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src={content.videoPoster.src}
                alt={content.videoPoster.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-green-900/75 via-forest-green-900/10 to-transparent" />
              <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-forest-green-900 transition-[background-color,scale] duration-150 group-hover:bg-amber-300 group-active:scale-[0.96] sm:h-20 sm:w-20">
                <Play size={28} className="relative ml-1 fill-current" />
              </span>
              <span className="absolute bottom-5 left-5 z-10 text-left sm:bottom-6 sm:left-6">
                <span className="block font-serif text-lg leading-snug font-bold text-white sm:text-2xl">
                  {content.videoCaptionTitle}
                </span>
                <span className="mt-1 block text-sm text-white/75">{content.videoCaptionMeta}</span>
              </span>
            </button>
          )}
          </motion.div>
          )}

          {/* Photo tiles — all the same size; tap one to see it full size */}
          {photos.map((photo, i) => {
            const isLead = leadIsPhoto && i === 0;
            // Rows always end flush: the last photo stretches over any empty cells
            const last = i === photos.length - 1;
            const fill = isLead
              ? 'col-span-2 row-span-2 shadow-float'
              : cn(last && fillSm === 2 && 'col-span-2', last && lgSpan[fillLg]);

            return (
              <motion.button
                key={`${photo.src}-${i}`}
                type="button"
                variants={galleryItem}
                onClick={(): void => setLightbox(photo)}
                aria-label={`View photo full size: ${photo.alt}`}
                className={cn(
                  'group relative cursor-pointer overflow-hidden rounded-2xl ring-1 ring-white/10 transition-[box-shadow,scale] duration-300 hover:shadow-float hover:ring-amber-300/50 active:scale-[0.98]',
                  fill,
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  sizes={isLead ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 50vw, 25vw'}
                />
                {/* The lead photo carries the outreach caption the video would have had */}
                {isLead && (content.videoCaptionTitle || content.videoCaptionMeta) && (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-t from-forest-green-900/75 via-forest-green-900/10 to-transparent" />
                    <span className="absolute bottom-5 left-5 z-10 text-left sm:bottom-6 sm:left-6">
                      <span className="block font-serif text-lg leading-snug font-bold text-white sm:text-2xl">
                        {content.videoCaptionTitle}
                      </span>
                      <span className="mt-1 block text-sm text-white/75">{content.videoCaptionMeta}</span>
                    </span>
                  </>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox — the tapped photo at its natural size */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(): void => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-green-900/95 p-4 backdrop-blur-sm sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <button
              type="button"
              onClick={(): void => setLightbox(null)}
              aria-label="Close photo"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event): void => event.stopPropagation()}
              className="relative h-full max-h-[85vh] w-full max-w-5xl"
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
