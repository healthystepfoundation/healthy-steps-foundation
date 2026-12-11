import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Mail, Phone } from 'lucide-react';
import DonatePageClient from './DonatePageClient';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { ORG } from '@/lib/constants';
import { ContentIcon } from '@/lib/icons';
import { getPageContent } from '@/lib/cms/content';
import { getCheckDetails } from '@/lib/cms/collections';
import { sectionHidden } from '@/lib/cms/merge';
import { donateSchema } from '@/lib/cms/pages/donate';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support Healthy Steps Foundation and help families in Uganda thrive.',
};

function str(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export default async function DonatePage(): Promise<React.JSX.Element> {
  const content = await getPageContent(donateSchema);
  // Emptied check-detail fields fall back to the code values in getCheckDetails,
  // so the box always matches what the pledge and receipt PDFs print.
  const checkDetails = await getCheckDetails();
  const formCopy = {
    ...content,
    checkPayableTo: checkDetails.payableTo,
    checkMemo: checkDetails.memo,
    checkMailingAddress: checkDetails.mailingAddress,
    // The check panel needs its heading; an emptied save (the live override is
    // "" from before this was the panel heading) falls back to the default.
    checkStepsTitle: content.checkStepsTitle.trim() || donateSchema.defaults.checkStepsTitle,
  };
  const showSidebar = !sectionHidden(content, 'sidebar');

  return (
    <>
      {/* Hero — real field photo, words bottom-left */}
      <PageHero
        title={content.heroEyebrow}
        subtitle={content.heroHeadline}
        lead={content.heroLead}
        image={{ src: content.heroImage.src, alt: content.heroImage.alt }}
      />

      {/* Main content — form + sidebar */}
      <section className="bg-warm-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

            {/* Donation Form — takes 2/3 width, or all of it without the sidebar */}
            <div className={cn('bg-white rounded-2xl shadow-soft p-5 sm:p-8', showSidebar ? 'lg:col-span-2' : 'lg:col-span-3')}>
              <SectionHeading
                size="md"
                className="mb-10"
                title={content.formTitle}
                lead={content.formLead}
              />
              <Suspense fallback={
                // Placeholder blocks in the shape of the form, rather than a spinner
                <div className="animate-pulse space-y-4" aria-busy="true" aria-label="Loading the donation form">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="h-20 rounded-xl bg-warm-gray-100" />
                    <div className="h-20 rounded-xl bg-warm-gray-100" />
                  </div>
                  <div className="h-11 rounded-xl bg-warm-gray-100" />
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <div key={i} className="h-11 rounded-lg bg-warm-gray-100" />
                    ))}
                  </div>
                  <div className="h-40 rounded-xl bg-warm-gray-100" />
                </div>
              }>
                <DonatePageClient copy={formCopy} />
              </Suspense>
            </div>

            {/* Sidebar — takes 1/3 width */}
            {showSidebar && (
            // Stays in view beside the long form on laptops, so help and the
            // security note are never more than a glance away
            <div className="space-y-6 lg:sticky lg:top-28">

              {/* Secure Giving — replaces the former "Two Ways to Give" and
                  "Safe & Transparent" cards (client direction) */}
              <div className="bg-forest-green-900 rounded-2xl p-6">
                <div className="w-8 h-0.5 bg-amber-400 mb-3" />
                <div className="flex items-center gap-2 mb-3">
                  <ContentIcon name="Shield" size={18} className="text-amber-400" />
                  <h3 className="font-bold text-white font-serif text-lg">{content.secureTitle}</h3>
                </div>
                <p className="text-forest-green-200 text-sm leading-relaxed">
                  {content.secureText}
                </p>
              </div>

              {/* Questions */}
              <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                <h3 className="font-bold text-warm-gray-900 mb-3">{content.questionsTitle}</h3>
                <p className="text-warm-gray-500 text-sm mb-4">{content.questionsText}</p>
                <div className="-my-1.5">
                  <a
                    href={`mailto:${ORG.email}`}
                    className="flex min-h-11 items-center gap-2 break-all text-forest-green-600 text-sm hover:text-forest-green-700 transition-colors font-medium"
                  >
                    <Mail size={15} /> {ORG.email}
                  </a>
                  {ORG.phone.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      className="flex min-h-11 items-center gap-2 break-all text-forest-green-600 text-sm hover:text-forest-green-700 transition-colors font-medium"
                    >
                      <Phone size={15} /> {num}
                    </a>
                  ))}
                </div>
              </div>

            </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom trust bar */}
      {!sectionHidden(content, 'trust') && (
      <section className="py-10 px-6 bg-forest-green-900 text-white">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {content.trustPoints.map((point, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <ContentIcon name={str(point.icon)} size={22} className="text-amber-400" />
                <p className="font-semibold text-white text-sm">{str(point.label)}</p>
                <p className="text-forest-green-300 text-xs leading-relaxed">{str(point.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
