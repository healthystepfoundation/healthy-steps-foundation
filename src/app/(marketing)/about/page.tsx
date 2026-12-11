import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle, Eye, Target } from 'lucide-react';
import FadeUp from '@/components/ui/FadeUp';
import SectionHeading from '@/components/ui/SectionHeading';
import { ContentIcon } from '@/lib/icons';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { aboutSchema } from '@/lib/cms/pages/about';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Healthy Steps Foundation: our story, mission, vision, and values.',
};

const BODY = 'text-[1.0625rem] sm:text-lg leading-[1.75] text-warm-gray-700';

function SerifLead({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}): React.JSX.Element {
  return (
    <span
      className={`block font-serif text-xl leading-snug font-normal sm:text-2xl ${
        dark ? 'text-white/90' : 'text-warm-gray-700'
      }`}
    >
      {children}
    </span>
  );
}

export default async function AboutPage(): Promise<React.JSX.Element> {
  const content = await getPageContent(aboutSchema);

  return (
    <>
      {/* Hero — split screen, words anchored low */}
      <section className="overflow-hidden bg-forest-green-900">
        <div className="grid min-h-[82vh] grid-cols-1 lg:grid-cols-2">
          {/* Left — text panel */}
          <div className="flex items-end bg-forest-green-900 px-6 pt-36 pb-16 text-white sm:px-10 sm:pb-20 lg:px-16 lg:pb-24 xl:px-20">
            <div className="max-w-xl">
              <FadeUp>
                <div className="mb-6 h-0.5 w-12 bg-amber-400" />
                <h1 className="font-serif text-[2.75rem] leading-[1.02] font-black tracking-tight text-balance sm:text-6xl lg:text-7xl">
                  {content.heroEyebrow}
                </h1>
              </FadeUp>
              <FadeUp delay={0.08}>
                <p className="mt-5 font-serif text-xl leading-snug font-normal text-white/90 sm:text-2xl lg:text-[1.75rem]">
                  {content.heroTitle}
                </p>
              </FadeUp>
              <FadeUp delay={0.16}>
                <p className="mt-6 max-w-[60ch] text-[1.0625rem] leading-relaxed text-forest-green-50/90 sm:text-xl">
                  {content.heroLead}
                </p>
              </FadeUp>
            </div>
          </div>
          {/* Right — real community photo */}
          <div className="grain-overlay relative min-h-[60vh] lg:min-h-0">
            <Image
              src={content.heroImage.src}
              alt={content.heroImage.alt}
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Our Story — editorial split, large portrait photo */}
      {!sectionHidden(content, 'story') && (
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                title={content.storyEyebrow}
                lead={<SerifLead>{content.storyTitle}</SerifLead>}
              />
              <FadeUp delay={0.06}>
                <div className={`mt-10 max-w-[68ch] space-y-6 ${BODY}`}>
                  {content.storyParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </FadeUp>
            </div>

            <FadeUp delay={0.12} className="lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-float">
                <Image
                  src={content.storyImage.src}
                  alt={content.storyImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      )}

      {/* Vision & Mission — two typographic columns, then a full-width photo band */}
      {!sectionHidden(content, 'purpose') && (
      <section className="bg-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading className="mb-14 sm:mb-20" title={content.purposeEyebrow} />

          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:gap-20">
            <FadeUp>
              <div className="border-t border-warm-gray-300 pt-8">
                <div className="mb-5 flex items-center gap-3">
                  <Eye size={22} className="shrink-0 text-forest-green-600" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-bold text-warm-gray-900 sm:text-3xl">
                    {content.visionTitle}
                  </h3>
                </div>
                <p className="max-w-[60ch] font-serif text-xl leading-[1.6] text-warm-gray-800 sm:text-[1.375rem]">
                  {content.visionText}
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.06}>
              <div className="border-t border-warm-gray-300 pt-8">
                <div className="mb-5 flex items-center gap-3">
                  <Target size={22} className="shrink-0 text-amber-600" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-bold text-warm-gray-900 sm:text-3xl">
                    {content.missionTitle}
                  </h3>
                </div>
                <p className="max-w-[60ch] font-serif text-xl leading-[1.6] text-warm-gray-800 sm:text-[1.375rem]">
                  {content.missionText}
                </p>
              </div>
            </FadeUp>
          </div>

          {/* Photo carried over from the removed Where We Work section */}
          <FadeUp delay={0.12}>
            <div className="relative mt-16 aspect-[4/3] overflow-hidden rounded-3xl shadow-float sm:mt-24 sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image
                src={content.purposeImage.src}
                alt={content.purposeImage.alt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1280px) 100vw, 1232px"
              />
            </div>
          </FadeUp>
        </div>
      </section>
      )}

      {/* Who We Serve */}
      {!sectionHidden(content, 'who') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                title={content.whoEyebrow}
                lead={<SerifLead>{content.whoTitle}</SerifLead>}
              />
              <FadeUp delay={0.06}>
                <div className={`mt-10 max-w-[68ch] space-y-6 ${BODY}`}>
                  {content.whoParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </FadeUp>
            </div>

            <FadeUp delay={0.12} className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-3xl bg-white p-8 shadow-soft sm:p-10">
                <h3 className="font-serif text-2xl font-bold text-warm-gray-900">
                  {content.eligibilityHeading}
                </h3>
                <ul className="mt-6 divide-y divide-warm-gray-200">
                  {content.eligibility.map((item) => (
                    <li key={item} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <CheckCircle
                        size={20}
                        className="mt-1 shrink-0 text-forest-green-600"
                        aria-hidden="true"
                      />
                      <span className="text-base leading-[1.7] text-warm-gray-700 sm:text-[1.0625rem]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      )}

      {/* How We Serve — sticky heading beside a numbered list */}
      {!sectionHidden(content, 'process') && (
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  title={content.processEyebrow}
                  lead={<SerifLead>{content.processTitle}</SerifLead>}
                />
              </div>
            </div>

            <ol className="divide-y divide-warm-gray-300 border-y border-warm-gray-300 lg:col-span-7">
              {content.steps.map((step, i) => (
                <li key={i}>
                  <FadeUp delay={i * 0.06}>
                    <div className="flex gap-6 py-8 sm:gap-10 sm:py-10">
                      <span
                        className="w-12 shrink-0 font-serif text-4xl leading-none font-black text-forest-green-600 tabular-nums sm:w-16 sm:text-5xl"
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-warm-gray-900 sm:text-2xl">
                          {String(step.title ?? '')}
                        </h3>
                        <p className={`mt-3 max-w-[60ch] ${BODY}`}>
                          {String(step.description ?? '')}
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      )}

      {/* Our Values — typographic list on dark */}
      {!sectionHidden(content, 'values') && (
      <section className="bg-forest-green-900 py-24 text-white sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 sm:mb-20"
            tone="dark"
            title={content.valuesEyebrow}
            lead={<SerifLead dark>{content.valuesTitle}</SerifLead>}
          />

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {content.values.map((value, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <div className="h-full border-t border-white/15 pt-6">
                  <div className="mb-3 flex items-center gap-3">
                    <ContentIcon
                      name={String(value.icon ?? '')}
                      size={20}
                      className="shrink-0 text-amber-400"
                    />
                    <h3 className="font-serif text-xl font-bold sm:text-2xl">
                      {String(value.title ?? '')}
                    </h3>
                  </div>
                  <p className="text-[1.0625rem] leading-[1.7] text-forest-green-100/85">
                    {String(value.description ?? '')}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      )}

    </>
  );
}
