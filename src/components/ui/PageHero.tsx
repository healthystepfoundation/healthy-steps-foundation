import Image from 'next/image';
import FadeUp from '@/components/ui/FadeUp';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  /** The page's h1 (by the 2026-09-14 hierarchy: the short page name, e.g. "Impact Stories"). */
  title: React.ReactNode;
  /** Serif line under the title. */
  subtitle?: React.ReactNode;
  /** Intro paragraph. */
  lead?: React.ReactNode;
  /** Full-bleed photo. Without one the hero is typographic on forest green. */
  image?: { src: string; alt: string };
  /** CSS object-position for the photo, e.g. "center 30%". */
  focus?: string;
  /** Buttons or links under the lead. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * The inner-page hero (2026-12 design upgrade). Full-bleed real photo, words
 * anchored to the bottom-left like a documentary title card, display-size
 * serif title. Overlays follow Rule 3 of the design system: a left-to-right
 * scrim for the words plus a bottom scrim so they always sit on dark.
 *
 * Every inner page uses this, so a change here changes the whole site.
 */
export default function PageHero({
  title,
  subtitle,
  lead,
  image,
  focus = 'center',
  children,
  className,
}: PageHeroProps): React.JSX.Element {
  return (
    <section
      className={cn(
        'relative isolate flex items-end overflow-hidden bg-forest-green-900',
        image ? 'grain-overlay min-h-[76svh] lg:min-h-[82vh]' : 'min-h-[56svh] lg:min-h-[60vh]',
        className,
      )}
    >
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
            style={{ objectPosition: focus }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-green-900/90 via-forest-green-900/55 to-forest-green-900/10" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-green-900/90 via-forest-green-900/25 to-transparent" />
        </>
      )}

      <div className="container mx-auto w-full px-6 pt-40 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <FadeUp>
            <div className="mb-6 h-0.5 w-12 bg-amber-400" />
            <h1 className="font-serif text-[2.75rem] leading-[1.02] font-black tracking-tight text-balance text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              {title}
            </h1>
          </FadeUp>
          {subtitle && (
            <FadeUp delay={0.08}>
              <p className="mt-5 font-serif text-xl leading-snug text-white/90 sm:text-2xl lg:text-[1.75rem]">
                {subtitle}
              </p>
            </FadeUp>
          )}
          {lead && (
            <FadeUp delay={0.16}>
              <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-forest-green-50/90 sm:text-xl">
                {lead}
              </p>
            </FadeUp>
          )}
          {children && (
            <FadeUp delay={0.24}>
              <div className="mt-10">{children}</div>
            </FadeUp>
          )}
        </div>
      </div>
    </section>
  );
}
