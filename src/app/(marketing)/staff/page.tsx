import type { Metadata } from 'next';
import Image from 'next/image';
import StaffCard from '@/components/staff/StaffCard';
import FadeUp from '@/components/ui/FadeUp';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { getPageContent } from '@/lib/cms/content';
import { sectionHidden } from '@/lib/cms/merge';
import { staffSchema } from '@/lib/cms/pages/staff';
import type { ContentItem, MediaValue } from '@/lib/cms/types';
import type { StaffMember } from '@/types';

export const metadata: Metadata = {
  title: 'Our Staff',
  description: 'Meet the dedicated team behind Healthy Steps Foundation in Wakiso, Uganda.',
};

function str(value: ContentItem[string] | undefined): string {
  return typeof value === 'string' ? value : '';
}

function toStaffMember(row: ContentItem, index: number): StaffMember {
  const photo = row.photo as MediaValue | undefined;
  return {
    id: `${index}-${str(row.name)}`,
    name: str(row.name),
    title: str(row.title),
    bio: str(row.bio),
    photo: photo?.src || undefined,
    photoAlt: photo?.alt,
  };
}

export default async function StaffPage(): Promise<React.JSX.Element> {
  const content = await getPageContent(staffSchema);
  const members = content.members.map(toStaffMember);

  return (
    <>
      <PageHero
        title={content.heroEyebrow}
        subtitle={content.heroTitle}
        lead={content.heroLead}
        image={{ src: content.heroImage.src, alt: content.heroImage.alt }}
      />

      {/* Staff Grid */}
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            className="mb-14 sm:mb-20"
            title={content.gridEyebrow}
            lead={
              <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                {content.gridTitle}
              </span>
            }
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {members.map((member, i) => (
              <FadeUp key={member.id} delay={i * 0.06} className="h-full">
                <StaffCard member={member} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Values strip */}
      {!sectionHidden(content, 'strip') && (
      <section className="bg-forest-green-50 py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-10 lg:gap-16">
            {content.strip.map((entry, i) => (
              <FadeUp key={i} delay={i * 0.06}>
                <div className="border-t border-warm-gray-300 pt-8">
                  <div className="mb-4 font-serif text-6xl leading-none font-black tracking-tight text-forest-green-600 sm:text-7xl">
                    {str(entry.number)}
                  </div>
                  <div className="font-serif text-xl font-bold text-warm-gray-900 sm:text-2xl">
                    {str(entry.label)}
                  </div>
                  <div className="mt-2 text-[1.0625rem] leading-[1.7] text-warm-gray-600">
                    {str(entry.sub)}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Team photo — full-width band */}
      {!sectionHidden(content, 'photo') && (
      <section className="bg-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <FadeUp>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-float sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image
                src={content.teamImage.src}
                alt={content.teamImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1232px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-green-900/30 to-transparent" />
            </div>
          </FadeUp>
        </div>
      </section>
      )}

    </>
  );
}
