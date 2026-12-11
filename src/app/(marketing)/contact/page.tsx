import type { Metadata } from 'next';
import { Mail, Phone, Clock } from 'lucide-react';
import { ORG } from '@/lib/constants';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/contact/ContactForm';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { contactSchema } from '@/lib/cms/pages/contact';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    "Get in touch with Healthy Steps Foundation in Ndejje, Wakiso, Uganda. Whether you need support, want to partner, or have a question, we'd love to hear from you.",
};

export default async function ContactPage(): Promise<React.JSX.Element> {
  const content = await getPageContent(contactSchema);

  const showStrip = !sectionHidden(content, 'strip');

  return (
    <>
      {/* Hero — full-bleed photo, words bottom-left */}
      <PageHero
        title={content.heroEyebrow}
        subtitle={content.heroTitle}
        lead={content.heroLead}
        image={{ src: content.heroImage.src, alt: content.heroImage.alt }}
      />

      {/* Contact details beside the message form */}
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className={cn('grid grid-cols-1 gap-14 lg:gap-16', showStrip && 'lg:grid-cols-12')}>

            {/* Quick-contact rows */}
            {showStrip && (
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <div className="mb-8 h-0.5 w-12 bg-amber-500" />
                <ul className="divide-y divide-warm-gray-200 border-y border-warm-gray-200">
                  <li>
                    <FadeUp>
                      <a href={`mailto:${ORG.email}`} className="group flex items-start gap-5 py-7">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-green-900 text-amber-400 transition-colors group-hover:bg-forest-green-700">
                          <Mail size={22} />
                        </span>
                        <span className="min-w-0 pt-1">
                          <span className="block text-sm font-semibold tracking-widest text-warm-gray-600 uppercase">
                            {content.stripEmailLabel}
                          </span>
                          <span className="mt-1 block font-serif text-lg font-bold break-all text-warm-gray-900 transition-colors group-hover:text-forest-green-700 sm:text-xl">
                            {ORG.email}
                          </span>
                        </span>
                      </a>
                    </FadeUp>
                  </li>

                  <li>
                    <FadeUp delay={0.06}>
                      <div className="flex items-start gap-5 py-7">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-green-900 text-amber-400">
                          <Phone size={22} />
                        </span>
                        <div className="min-w-0 pt-1">
                          <p className="text-sm font-semibold tracking-widest text-warm-gray-600 uppercase">
                            {content.stripPhoneLabel}
                          </p>
                          <div className="mt-1 flex flex-col">
                            {ORG.phone.map((num) => (
                              <a
                                key={num}
                                href={`tel:${num}`}
                                className="flex min-h-11 items-center font-serif text-lg font-bold text-warm-gray-900 transition-colors hover:text-forest-green-700 sm:text-xl"
                              >
                                {num}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </FadeUp>
                  </li>

                  <li>
                    <FadeUp delay={0.12}>
                      <div className="flex items-start gap-5 py-7">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-green-900 text-amber-400">
                          <Clock size={22} />
                        </span>
                        <div className="min-w-0 pt-1">
                          <p className="text-sm font-semibold tracking-widest text-warm-gray-600 uppercase">
                            {content.stripResponseLabel}
                          </p>
                          <p className="mt-1 font-serif text-lg font-bold text-warm-gray-900 sm:text-xl">
                            {content.stripResponseValue}
                          </p>
                        </div>
                      </div>
                    </FadeUp>
                  </li>
                </ul>
              </div>
            </div>
            )}

            {/* Message form */}
            <div className={cn(showStrip ? 'lg:col-span-7' : 'mx-auto w-full max-w-3xl')}>
              <SectionHeading
                title={content.formEyebrow}
                lead={
                  <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                    {content.formTitle}
                  </span>
                }
              />
              <FadeUp delay={0.06}>
                <p className="mt-5 mb-10 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                  {content.formLead}
                </p>
                <ContactForm />
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
