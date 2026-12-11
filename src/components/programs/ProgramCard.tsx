import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProgramIcon } from '@/lib/icons';
import type { ProgramView } from '@/types';

interface ProgramCardProps {
  program: ProgramView;
}

/**
 * Photo-led program card (2026-12 design upgrade). The real field photo does
 * the work: large 4:3 frame, a slow scale on hover, no lift, no gloss.
 */
export default function ProgramCard({ program }: ProgramCardProps): React.JSX.Element {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-lift"
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-green-100">
        <Image
          src={program.image}
          alt={program.imageAlt}
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Small solid icon chip */}
        <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest-green-700 shadow-soft">
          <ProgramIcon name={program.icon} size={18} aria-hidden="true" />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-serif text-2xl leading-tight font-bold tracking-tight text-warm-gray-900 transition-colors duration-300 group-hover:text-forest-green-700">
          {program.name}
        </h3>
        <p className="mt-3 flex-1 text-[1.0625rem] leading-relaxed text-warm-gray-700">
          {program.shortDescription}
        </p>

        <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-forest-green-700">
          Learn more
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
