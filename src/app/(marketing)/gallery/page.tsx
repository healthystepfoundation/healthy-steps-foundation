import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import EventChapter, { type EventChapterProps } from '@/components/gallery/EventChapter';
import GalleryNav from '@/components/gallery/GalleryNav';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { EVENT_SLOTS, gallerySchema, type GalleryContent } from '@/lib/cms/pages/gallery';
import type { ContentItem, MediaValue } from '@/lib/cms/types';

export const metadata: Metadata = {
  title: 'Gallery | Healthy Steps Foundation',
  description:
    'Photos and videos from Healthy Steps Foundation outreaches in Uganda, including the 2026 back-to-school outreaches and November food distributions.',
};

/** List rows hold `{ photo }`; drop any row whose photo was never filled in. */
function photosOf(rows: ContentItem[]): MediaValue[] {
  return rows
    .map((row) => row.photo)
    .filter((photo): photo is MediaValue => typeof photo === 'object' && !Array.isArray(photo) && photo.src !== '');
}

/** "2026-10-10" → "10 Oct", for the compact jump links in the hero. */
function shortDate(iso: string): string {
  const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${Number(match[2])} ${months[Number(match[1]) - 1] ?? ''}`.trim();
}

type Chapter = Omit<EventChapterProps, 'tone'>;

/**
 * Every visible slot, newest outreach first. Slots are sorted by their date so
 * staff can put a new outreach in whichever slot is free; a slot with a date
 * that is not YYYY-MM-DD sinks to the bottom rather than breaking the page.
 */
function chapters(content: GalleryContent): Chapter[] {
  const sortKey = (iso: string): string => (/^\d{4}-\d{2}-\d{2}$/.test(iso.trim()) ? iso.trim() : '');

  return EVENT_SLOTS.filter((n) => !sectionHidden(content, `event${n}`))
    .map(
      (n): Chapter => ({
        id: `outreach-${n}`,
        title: content[`event${n}Title`],
        date: content[`event${n}Date`],
        place: content[`event${n}Place`],
        text: content[`event${n}Text`],
        video: content[`event${n}Video`],
        poster: content[`event${n}Poster`],
        videoCaption: content[`event${n}VideoCaption`],
        photos: photosOf(content[`event${n}Photos`]),
      }),
    )
    .filter((chapter) => chapter.photos.length > 0 || chapter.video.src.trim() !== '')
    .sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));
}

export default async function GalleryPage(): Promise<React.JSX.Element> {
  const content = await getPageContent(gallerySchema);
  const visibleChapters = chapters(content);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <Image
          src={content.heroImage.src}
          alt={content.heroImage.alt}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-green-900/95 via-forest-green-900/70 to-forest-green-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-green-900/55 via-transparent to-transparent" />

        <div className="relative z-10 container mx-auto px-6 py-28">
          <div className="mb-4 h-0.5 w-10 bg-amber-400" />
          <h1 className="max-w-2xl font-serif text-4xl leading-tight font-black text-white sm:text-5xl lg:text-6xl">
            {content.heroEyebrow}
          </h1>
          <p className="mt-3 max-w-2xl font-serif text-xl leading-snug font-normal text-white/90 sm:text-2xl">
            {content.heroTitle}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-forest-green-100 sm:text-xl">
            {content.heroLead}
          </p>

          {/* Jump straight to an outreach */}
          {visibleChapters.length > 1 && (
            <nav
              aria-label="Outreaches on this page"
              className="mt-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleChapters.map((chapter) => {
                const thumb = chapter.photos[0] ?? chapter.poster;
                return (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="group flex min-w-0 items-center gap-3 rounded-2xl bg-forest-green-900/60 p-2 pr-4 ring-1 ring-white/15 transition-[background-color,scale] duration-200 hover:bg-forest-green-900/80 active:scale-[0.98]"
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <Image src={thumb.src} alt="" fill className="object-cover" sizes="56px" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold tracking-widest text-amber-300 uppercase">
                        {shortDate(chapter.date)}
                      </span>
                      <span className="block text-sm leading-snug font-medium text-white line-clamp-2">
                        {chapter.place || chapter.title}
                      </span>
                    </span>
                    <ArrowDown
                      size={16}
                      className="shrink-0 text-white/60 transition-transform group-hover:translate-y-0.5"
                    />
                  </a>
                );
              })}
            </nav>
          )}
        </div>
      </section>

      {/* One chapter per outreach, newest first, alternating dark and light */}
      {visibleChapters.map((chapter, i) => (
        <EventChapter key={chapter.id} {...chapter} tone={i % 2 === 0 ? 'dark' : 'light'} />
      ))}

      <GalleryNav
        items={visibleChapters.map((chapter) => ({
          id: chapter.id,
          date: shortDate(chapter.date),
          place: chapter.place || chapter.title,
        }))}
      />
    </>
  );
}
