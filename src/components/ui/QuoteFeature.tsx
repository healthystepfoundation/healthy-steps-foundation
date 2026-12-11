import FadeUp from '@/components/ui/FadeUp';
import { cn } from '@/lib/utils';

interface QuoteFeatureProps {
  quote: string;
  name: string;
  location?: string;
  tag?: string;
  /** `dark` = forest-green-900 band; `light` = warm-white. */
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * One testimonial at display scale: the person's own words as the section
 * (design pattern "QuoteChapter"). Paragraph breaks in the quote are kept; the
 * opening paragraph is set larger so a long letter still reads as a pull-quote.
 * Words are placed exactly as given, never trimmed.
 */
export default function QuoteFeature({
  quote,
  name,
  location,
  tag,
  tone = 'dark',
  className,
}: QuoteFeatureProps): React.JSX.Element {
  const dark = tone === 'dark';
  const paragraphs = quote
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const [first, ...rest] = paragraphs;

  return (
    <section
      className={cn(
        'px-6 py-24 sm:py-28 lg:py-36',
        dark ? 'bg-forest-green-900 text-white' : 'bg-warm-white text-warm-gray-900',
        className,
      )}
    >
      <figure className="container mx-auto max-w-5xl">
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
            <p
              className={cn(
                'font-serif text-2xl leading-[1.4] whitespace-pre-line sm:text-3xl lg:text-[2.25rem] lg:leading-[1.35]',
                dark ? 'text-white' : 'text-warm-gray-900',
              )}
            >
              {first}
            </p>
          </FadeUp>
          {rest.length > 0 && (
            <FadeUp delay={0.12}>
              <div
                className={cn(
                  'mt-10 grid gap-6 text-[1.0625rem] leading-[1.8] sm:text-lg lg:grid-cols-2 lg:gap-x-14',
                  dark ? 'text-forest-green-100' : 'text-warm-gray-700',
                )}
              >
                {rest.map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </FadeUp>
          )}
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
      </figure>
    </section>
  );
}
