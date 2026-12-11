'use client';

import { useEffect, useRef, useState } from 'react';
import EventChapter, { type EventChapterProps } from '@/components/gallery/EventChapter';
import GalleryNav, { type GalleryNavItem } from '@/components/gallery/GalleryNav';

type Chapter = Omit<EventChapterProps, 'tone'>;

interface GalleryChaptersProps {
  /** Newest outreach first; the first one is shown until another is chosen. */
  chapters: Chapter[];
  navItems: GalleryNavItem[];
}

/** `#outreach-3` or a shared photo link `#photo-outreach-3-5` → `outreach-3`. */
function chapterIdFromHash(hash: string, ids: string[]): string | null {
  const photo = /^#photo-(.+)-\d+$/.exec(hash);
  const id = photo ? photo[1] : hash.slice(1);
  return ids.includes(id) ? id : null;
}

/**
 * Shows one outreach at a time (client request, 2026-12-11): choosing an
 * outreach from the hero cards or the floating switcher swaps in only that
 * outreach's story and photos, instead of scrolling through every other one.
 *
 * Selection lives in the URL hash (`#outreach-N`), so the existing anchor links
 * keep working, a chosen outreach can be shared, and a shared photo link
 * (`#photo-outreach-N-k`) opens on the right outreach.
 */
export default function GalleryChapters({ chapters, navItems }: GalleryChaptersProps): React.JSX.Element | null {
  const ids = chapters.map((chapter) => chapter.id);
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const scrollOnChange = useRef(false);
  const idsKey = ids.join('|');

  useEffect(() => {
    const known = idsKey.split('|');

    function fromHash(): void {
      const id = chapterIdFromHash(window.location.hash, known);
      if (!id) return; // closing a photo clears the hash; keep the current outreach
      // Scroll for an outreach link, not for a photo link (the viewer covers the page)
      scrollOnChange.current = !window.location.hash.startsWith('#photo-');
      setActiveId(id);
    }

    fromHash();
    window.addEventListener('hashchange', fromHash);
    return (): void => window.removeEventListener('hashchange', fromHash);
  }, [idsKey]);

  // The chosen outreach was not on the page when its link was followed, so the
  // browser could not scroll to it; do that once it has rendered.
  useEffect(() => {
    if (!scrollOnChange.current || !activeId) return;
    scrollOnChange.current = false;
    document.getElementById(activeId)?.scrollIntoView({ block: 'start' });
  }, [activeId]);

  const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];
  if (!active) return null;

  return (
    <>
      {/* key: a fresh chapter (collapsed grid, video stopped) on every switch */}
      <EventChapter key={active.id} {...active} tone="dark" />
      <GalleryNav items={navItems} activeId={active.id} />
    </>
  );
}
