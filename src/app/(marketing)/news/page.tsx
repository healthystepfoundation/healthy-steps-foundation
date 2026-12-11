import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Mail, Phone } from 'lucide-react';
import { ORG } from '@/lib/constants';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { buttonStyles } from '@/components/ui/Button';
import { getNewsUpdates, getCheckDetails } from '@/lib/cms/collections';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { newsSchema } from '@/lib/cms/pages/news';
import { donateSchema } from '@/lib/cms/pages/donate';

export const metadata: Metadata = {
  title: 'News | Healthy Steps Foundation',
  description:
    'Updates from Healthy Steps Foundation on recent events, fundraising, and what is next for families in Ndejje, Uganda.',
};

function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function NewsPage(): Promise<React.JSX.Element> {
  // The donate page owns the give-online link, so the News card reads the same saved value.
  const [content, updates, checkDetails, donate] = await Promise.all([
    getPageContent(newsSchema),
    getNewsUpdates(),
    getCheckDetails(),
    getPageContent(donateSchema),
  ]);

  const [latest, ...earlier] = updates;
  // The schema keeps at least one post, so this only trips if the data is edited
  // directly in the database.
  if (!latest) notFound();

  return (
    <>
      {/* Hero */}
      <PageHero
        title={content.heroEyebrow}
        subtitle={<span className="whitespace-pre-line">{content.heroTitle}</span>}
        lead={content.heroLead}
        image={{ src: latest.image, alt: latest.imageAlt ?? latest.title }}
      />

      {/* Latest update — editorial article layout */}
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <article className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  title={formatDate(latest.date)}
                  lead={
                    <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                      {latest.title}
                    </span>
                  }
                />
              </div>
            </header>

            <div className="lg:col-span-8">
              {/* The newest post's photo is already the page hero; it is not repeated here */}
              <FadeUp delay={0.06}>
                <div className="max-w-[68ch] text-[1.0625rem] leading-[1.8] text-warm-gray-800 sm:text-lg">
                  {content.salutation.trim() && (
                    <p className="mb-7 font-serif text-xl font-bold text-warm-gray-900">{content.salutation}</p>
                  )}
                  <div className="space-y-6">
                    {latest.body.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-10 border-t border-warm-gray-200 pt-8 text-warm-gray-700">
                    {content.signOffPrefix}
                    <br />
                    <span className="font-serif text-xl font-bold text-warm-gray-900">
                      {latest.signOff.name}
                      {latest.signOff.title && `, ${latest.signOff.title}`}
                    </span>
                  </p>
                </div>
              </FadeUp>
            </div>
          </article>
        </div>
      </section>

      {/* Older posts — only rendered once a second update exists */}
      {earlier.length > 0 && (
        <section className="bg-white py-24 sm:py-32 lg:py-36">
          <div className="container mx-auto max-w-7xl px-6">
            <SectionHeading className="mb-14" title={content.earlierHeading} />
            <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              {earlier.map((post, i) => (
                <li key={post.slug}>
                  <FadeUp delay={i * 0.06} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
                      {post.image && (
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.imageAlt ?? post.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-8">
                        <p className="mb-3 text-sm font-semibold tracking-widest text-forest-green-700 uppercase">
                          {formatDate(post.date)}
                        </p>
                        <h3 className="mb-3 font-serif text-2xl leading-snug font-bold text-warm-gray-900">
                          {post.title}
                        </h3>
                        <p className="text-[1.0625rem] leading-[1.75] text-warm-gray-600">{post.excerpt}</p>
                      </div>
                    </article>
                  </FadeUp>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* How to give in response to this update */}
      {!sectionHidden(content, 'give') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 sm:mb-16"
            title={content.giveEyebrow}
            lead={
              <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                {content.giveTitle}
              </span>
            }
          />

          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <FadeUp delay={0.06}>
              <div className="h-full border-t-2 border-forest-green-200 pt-8">
                <h3 className="mb-4 font-serif text-2xl font-bold text-warm-gray-900 sm:text-3xl">
                  {content.giveOnlineTitle}
                </h3>
                <p className="max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                  {content.giveOnlineText}
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.12}>
              <div className="h-full border-t-2 border-forest-green-200 pt-8">
                <h3 className="mb-4 font-serif text-2xl font-bold text-warm-gray-900 sm:text-3xl">
                  {content.giveCheckTitle}
                </h3>
                <p className="max-w-[68ch] text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                  {content.giveCheckIntro} <strong className="text-warm-gray-900">{checkDetails.payableTo}</strong>, with{' '}
                  <strong className="text-warm-gray-900">{checkDetails.memo}</strong> on the FOR line, and mail to:
                </p>
                <p className="mt-5 font-serif text-xl leading-snug font-bold text-warm-gray-900">
                  {checkDetails.mailingAddress}
                </p>
                {donate.checkLinkUrl && (
                  <p className="mt-5 text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                    Or give online:{' '}
                    <a
                      href={donate.checkLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sweep font-semibold text-forest-green-700"
                    >
                      {donate.checkLinkLabel || 'giving form'}
                    </a>
                  </p>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      )}

      {/* CTA */}
      {!sectionHidden(content, 'cta') && (
      <section className="bg-forest-green-900 py-24 text-white sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                tone="dark"
                title={content.ctaEyebrow}
                lead={
                  <span className="block font-serif text-xl leading-snug font-normal whitespace-pre-line text-white/90 sm:text-2xl">
                    {content.ctaTitle}
                  </span>
                }
              />
              <FadeUp delay={0.08}>
                <p className="mt-6 max-w-[68ch] text-[1.0625rem] leading-[1.75] text-forest-green-100 sm:text-lg">
                  {content.ctaLead}
                </p>
              </FadeUp>
            </div>
            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <a
                  href={`mailto:${ORG.email}`}
                  className={buttonStyles('primary', 'lg', 'w-full sm:w-auto')}
                >
                  <Mail size={20} />
                  {content.ctaEmailLabel}
                </a>
                <a
                  href={`tel:${ORG.phone[0]}`}
                  className={buttonStyles('onDark', 'lg', 'w-full sm:w-auto')}
                >
                  <Phone size={20} />
                  {content.ctaPhoneLabel}
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
