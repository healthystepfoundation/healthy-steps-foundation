import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProgramCard from '@/components/programs/ProgramCard';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { ProgramIcon, ContentIcon } from '@/lib/icons';
import { getPrograms } from '@/lib/cms/collections';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { programsIndexSchema } from '@/lib/cms/pages/programs';

export const metadata: Metadata = {
  title: 'Our Programs',
  description: 'Six programs supporting families in Wakiso, Uganda: food, clothing, education, vocation, medical care, and mental health resources.',
};

const SERIF_LEAD = 'block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl';

export default async function ProgramsPage(): Promise<React.JSX.Element> {
  const [content, programs] = await Promise.all([
    getPageContent(programsIndexSchema),
    getPrograms(),
  ]);

  return (
    <>
      <PageHero
        title={content.heroEyebrow}
        subtitle={content.heroTitle}
        lead={content.heroLead}
        image={{ src: content.heroImage.src, alt: content.heroImage.alt }}
      />

      {/* Why 6 programs — typographic columns */}
      {!sectionHidden(content, 'why') && (
      <section className="bg-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 max-w-3xl sm:mb-20"
            title={content.whyEyebrow}
            lead={<span className={SERIF_LEAD}>{content.whyTitle}</span>}
          />
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
            {content.why.map((reason, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <div className="border-t border-warm-gray-300 pt-6">
                  <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-warm-gray-900 sm:text-2xl">
                    <ContentIcon
                      name={String(reason.icon ?? '')}
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-forest-green-600"
                    />
                    {String(reason.label ?? '')}
                  </h3>
                  <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                    {String(reason.desc ?? '')}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Program Cards Grid */}
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-14 grid grid-cols-1 gap-8 sm:mb-20 lg:grid-cols-12 lg:items-end lg:gap-12">
            <SectionHeading
              className="lg:col-span-7"
              title={content.gridEyebrow}
              lead={<span className={SERIF_LEAD}>{content.gridTitle}</span>}
            />
            <FadeUp className="lg:col-span-5" delay={0.06}>
              <p className="max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                {content.gridLead}
              </p>
            </FadeUp>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {programs.map((program, i) => (
              <FadeUp key={program.slug} delay={i * 0.06} className="h-full">
                <ProgramCard program={program} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* How they connect — clean link list */}
      {!sectionHidden(content, 'connect') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-14 grid grid-cols-1 gap-8 sm:mb-20 lg:grid-cols-12 lg:items-end lg:gap-12">
            <SectionHeading
              className="lg:col-span-7"
              title={content.connectEyebrow}
              lead={<span className={SERIF_LEAD}>{content.connectTitle}</span>}
            />
            <FadeUp className="lg:col-span-5" delay={0.06}>
              <p className="max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                {content.connectLead}
              </p>
            </FadeUp>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-12">
            {programs.map((program, i) => (
              <li
                key={program.slug}
                className="border-b border-warm-gray-300 first:border-t sm:[&:nth-child(2)]:border-t lg:[&:nth-child(3)]:border-t"
              >
                <FadeUp delay={i * 0.06}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="group flex min-h-14 items-center gap-4 py-3 text-lg font-semibold text-warm-gray-900 transition-colors duration-200 hover:text-forest-green-700"
                  >
                    <ProgramIcon
                      name={program.icon}
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-forest-green-600"
                    />
                    <span className="flex-1 leading-snug">{program.name}</span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-forest-green-600 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    />
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

    </>
  );
}
