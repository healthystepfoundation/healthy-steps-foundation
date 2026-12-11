import { ButtonLink } from '@/components/ui/Button';
import PageHero from '@/components/ui/PageHero';
import type { ProgramView } from '@/types';

interface ProgramHeroProps {
  program: ProgramView;
}

/** Individual program hero: the shared documentary-style PageHero. */
export default function ProgramHero({ program }: ProgramHeroProps): React.JSX.Element {
  return (
    <PageHero
      title={program.name}
      lead={program.shortDescription}
      image={{ src: program.image, alt: program.imageAlt }}
    >
      <ButtonLink href={`/donate?fund=${program.fund}`} size="lg" className="w-full sm:w-auto">
        Support This Program
      </ButtonLink>
    </PageHero>
  );
}
