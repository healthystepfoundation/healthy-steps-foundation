import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import ProgramHero from '@/components/programs/ProgramHero';
import { ButtonLink } from '@/components/ui/Button';
import FadeUp from '@/components/ui/FadeUp';
import SectionHeading from '@/components/ui/SectionHeading';
import { PROGRAMS } from '@/lib/constants';
import { ProgramIcon } from '@/lib/icons';
import { getProgram, getPrograms } from '@/lib/cms/collections';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgram(slug);
  if (!program) return {};
  return {
    title: program.name,
    description: program.shortDescription,
  };
}

export default async function ProgramPage({ params }: Props): Promise<React.JSX.Element> {
  const { slug } = await params;
  const programs = await getPrograms();
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <>
      <ProgramHero program={program} />

      {/* About — editorial split: words left, photo right */}
      <section className="bg-warm-white py-24 sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                title="About This Program"
                lead={
                  <span className="block font-serif text-xl leading-snug font-normal text-warm-gray-700 sm:text-2xl">
                    {program.name}
                  </span>
                }
              />
              <FadeUp delay={0.06}>
                <div className="mt-10 max-w-[68ch] space-y-5 text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                  {program.description.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </FadeUp>

              {/* Who We Serve */}
              <FadeUp delay={0.12}>
                <div className="mt-14 max-w-[68ch] border-t border-warm-gray-300 pt-6">
                  <h3 className="flex items-center gap-3 font-serif text-xl font-bold text-warm-gray-900 sm:text-2xl">
                    <ProgramIcon
                      name={program.icon}
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-forest-green-600"
                    />
                    Who We Serve
                  </h3>
                  <p className="mt-4 text-[1.0625rem] leading-[1.75] text-warm-gray-700 sm:text-lg">
                    {program.whoWeServe}
                  </p>
                </div>
              </FadeUp>
            </div>

            {/* Program photo */}
            <FadeUp delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-forest-green-100 shadow-float lg:sticky lg:top-28">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Donate CTA */}
      {!program.donateStripHidden && (
      <section className="bg-forest-green-900 py-24 text-white sm:py-32 lg:py-36">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <SectionHeading
              className="lg:col-span-8"
              tone="dark"
              title={`Support ${program.name}`}
              lead={program.donateBlurb}
            />
            <FadeUp delay={0.08} className="lg:col-span-4 lg:flex lg:justify-end">
              <ButtonLink
                href={`/donate?fund=${program.fund}`}
                size="lg"
                className="w-full whitespace-nowrap sm:w-auto"
              >
                Donate to This Program
              </ButtonLink>
            </FadeUp>
          </div>
        </div>
      </section>
      )}

    </>
  );
}
