import type { Metadata } from 'next';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import QuoteFeature from '@/components/ui/QuoteFeature';
import SectionHeading from '@/components/ui/SectionHeading';
import StoriesGrid from '@/components/stories/StoriesGrid';
import { getPrograms, getTestimonials } from '@/lib/cms/collections';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { storiesSchema } from '@/lib/cms/pages/stories';

export const metadata: Metadata = {
  title: 'Stories | Healthy Steps Foundation',
  description:
    'Real stories from families and partners impacted by Healthy Steps Foundation: hope, resilience, and dignity in Uganda.',
};

export default async function StoriesPage(): Promise<React.JSX.Element> {
  const [content, testimonials, programs] = await Promise.all([
    getPageContent(storiesSchema),
    getTestimonials(),
    getPrograms(),
  ]);

  // The first testimonial is the featured letter; the rest fill the grid.
  const [featured, ...rest] = testimonials;

  return (
    <>
      {/* Hero — typographic (no photo for this page) */}
      <PageHero title={content.heroEyebrow} subtitle={content.heroTitle} lead={content.heroLead} />

      {/* Featured story at display scale */}
      {featured && (
        <QuoteFeature
          quote={featured.quote}
          name={featured.name}
          location={featured.location}
          tag={featured.program}
          photo={featured.photo ? { src: featured.photo, alt: featured.photoAlt ?? '' } : undefined}
          tone="light"
        />
      )}

      {/* Stories grid */}
      <section className="bg-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 sm:mb-16"
            title={content.gridEyebrow}
            lead={
              <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                {content.gridTitle}
              </span>
            }
          />

          {rest.length > 0 && <StoriesGrid testimonials={rest} />}

          {/* More stories note — a quiet closing line, not a tinted box */}
          <FadeUp delay={0.12} className="mt-16 max-w-[68ch] border-t border-warm-gray-200 pt-8">
            <h3 className="font-serif text-xl font-bold text-warm-gray-900">{content.moreTitle}</h3>
            <p className="mt-2 text-[1.0625rem] leading-[1.75] text-warm-gray-600 sm:text-lg">
              {content.moreText}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Programs that create stories */}
      {!sectionHidden(content, 'programs') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                title={content.programsEyebrow}
                lead={
                  <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                    {content.programsTitle}
                  </span>
                }
              />
              <FadeUp delay={0.08}>
                <p className="mt-6 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                  {content.programsLead}
                </p>
              </FadeUp>
            </div>

            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:self-end">
              {programs.map(({ slug, name }, i) => (
                <li key={slug} className="border-t border-forest-green-200">
                  <FadeUp delay={i * 0.06} className="py-5 font-serif text-xl font-bold text-forest-green-800 sm:text-2xl">
                    {name}
                  </FadeUp>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
