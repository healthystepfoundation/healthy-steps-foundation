import type { Metadata } from 'next';
import { Phone, CheckCircle, Clock } from 'lucide-react';
import { ORG } from '@/lib/constants';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { getHelpSchema } from '@/lib/cms/pages/get-help';

export const metadata: Metadata = {
  title: 'Get Help | Healthy Steps Foundation',
  description:
    'Healthy Steps Foundation provides emergency, temporary support to families in Ndejje, Uganda. Learn about our programs and how to reach out for help.',
};

function str(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export default async function GetHelpPage(): Promise<React.JSX.Element> {
  const content = await getPageContent(getHelpSchema);

  return (
    <>
      <PageHero
        title={content.heroEyebrow}
        subtitle={content.heroTitle}
        lead={content.heroLead}
      >
        <a
          href={`tel:${ORG.phone[0]}`}
          className={buttonStyles('primary', 'lg', 'w-full sm:w-auto')}
        >
          <Phone size={20} aria-hidden="true" />
          {content.heroCallLabel}
        </a>
      </PageHero>

      {/* Hours of Operation — heading left, typographic entries right */}
      {!sectionHidden(content, 'hours') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <SectionHeading
              className="lg:col-span-5"
              title={content.hoursEyebrow}
              lead={
                <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                  {content.hoursTitle}
                </span>
              }
            />

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:col-span-7">
              {content.hours.map((entry, i) => (
                <FadeUp key={i} delay={i * 0.06}>
                  <div className="border-t border-warm-gray-300 pt-6">
                    <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-warm-gray-900 sm:text-2xl">
                      <Clock size={20} aria-hidden="true" className="shrink-0 text-forest-green-600" />
                      {str(entry.title)}
                    </h3>
                    <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                      {str(entry.description)}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Our Promise — typographic columns on dark */}
      {!sectionHidden(content, 'promise') && (
      <section className="bg-forest-green-900 py-24 text-white sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 max-w-3xl sm:mb-20"
            tone="dark"
            title={content.promiseEyebrow}
            lead={
              <span className="block font-serif text-xl leading-snug font-normal text-white/90 sm:text-2xl">
                {content.promiseTitle}
              </span>
            }
          />

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-12">
            {content.promises.map((promise, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <div className="border-t border-white/20 pt-6">
                  <CheckCircle size={22} aria-hidden="true" className="text-amber-400" />
                  <h3 className="mt-4 font-serif text-xl font-bold text-white sm:text-2xl">
                    {str(promise.title)}
                  </h3>
                  <p className="mt-3 text-[1.0625rem] leading-[1.75] text-forest-green-100">
                    {str(promise.description)}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Contact CTA — editorial split */}
      {!sectionHidden(content, 'cta') && (
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
            <SectionHeading
              className="lg:col-span-7"
              title={content.ctaTitle}
              lead={content.ctaLead}
            />

            <FadeUp delay={0.08} className="lg:col-span-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:flex-col lg:items-start">
                {ORG.phone.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className={buttonStyles('secondary', 'lg', 'w-full sm:w-auto')}
                  >
                    <Phone size={20} aria-hidden="true" />
                    {num}
                  </a>
                ))}
              </div>
              <p className="mt-8 border-t border-warm-gray-300 pt-6 text-[1.0625rem] leading-relaxed text-warm-gray-700">
                {content.ctaEmailPrefix}{' '}
                <a
                  href={`mailto:${ORG.email}`}
                  className="link-sweep font-semibold break-all text-forest-green-700"
                >
                  {ORG.email}
                </a>
              </p>
            </FadeUp>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
