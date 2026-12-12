import Image from 'next/image';
import FadeUp from '@/components/ui/FadeUp';
import { cn } from '@/lib/utils';

interface QuoteFeatureProps {
  quote: string;
  name: string;
  location?: string;
  tag?: string;
  /** Optional portrait of the person, shown beside their words. */
  photo?: { src: string; alt: string };
  /** `dark` = forest-green-900 band; `light` = warm-white. */
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * One testimonial at display scale: the person's own words as the section
 * (design pattern "QuoteChapter"). Paragraph breaks in the quote are kept, and
 * every paragraph uses the same normal-weight text as the story cards (client
 * asked for uniform testimonial text, 2026-12-11). Words are placed exactly as
 * given, never trimmed. With a `photo`, the portrait sits beside the words on
 * a laptop and above them on a phone.
 */
export default function QuoteFeature({
  quote,
  name,
  location,
  tag,
  photo,
  tone = 'dark',
  className,
}: QuoteFeatureProps): React.JSX.Element {
  const dark = tone === 'dark';
  const paragraphs = quote
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      className={cn(
        'px-6 py-24 sm:py-28 lg:py-36',
        dark ? 'bg-forest-green-900 text-white' : 'bg-warm-white text-warm-gray-900',
        className,
      )}
    >
      <figure
        className={cn(
          'container mx-auto',
          photo ? 'grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16' : 'max-w-5xl',
        )}
      >
        {photo && (
          <FadeUp className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl shadow-float lg:max-w-none">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 384px, 100vw"
              />
            </div>
          </FadeUp>
        )}

        <div className={photo ? 'lg:col-span-7' : undefined}>
          <FadeUp>
            <span
              aria-hidden="true"
              className={cn(
                'block font-serif text-[6rem] leading-[0.6] font-black select-none sm:text-[8rem]',
                dark ? 'text-amber-400' : 'text-amber-500',
              )}
            >
              &ldquo;
            </span>
          </FadeUp>

          <blockquote className="mt-6">
            <FadeUp delay={0.06}>
              <div
                className={cn(
                  'max-w-[68ch] space-y-6 font-serif text-lg leading-[1.8] font-normal sm:text-xl',
                  dark ? 'text-white' : 'text-warm-gray-800',
                )}
              >
                {paragraphs.map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </FadeUp>
          </blockquote>

          <FadeUp delay={0.18}>
            <figcaption
              className={cn(
                'mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-8',
                dark ? 'border-white/15' : 'border-warm-gray-200',
              )}
            >
              <span className={cn('h-0.5 w-10', dark ? 'bg-amber-400' : 'bg-amber-500')} />
              <span className="font-serif text-xl font-bold">{name}</span>
              {location && (
                <span className={cn('text-sm', dark ? 'text-forest-green-200' : 'text-warm-gray-600')}>{location}</span>
              )}
              {tag && (
                <span
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-semibold',
                    dark ? 'bg-white/10 text-amber-300' : 'bg-forest-green-50 text-forest-green-700',
                  )}
                >
                  {tag}
                </span>
              )}
            </figcaption>
          </FadeUp>
        </div>
      </figure>
    </section>
  );
}
