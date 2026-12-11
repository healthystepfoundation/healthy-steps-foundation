import Image from 'next/image';
import type { StaffMember } from '@/types';

interface StaffCardProps {
  member: StaffMember;
}

export default function StaffCard({ member }: StaffCardProps): React.JSX.Element {
  // Generate initials from name for placeholder avatar
  const initials =
    member.name
      .split(' ')
      .filter((n) => n !== 'To' && n !== 'Be' && n !== 'Added')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || '?';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-lift">
      {/* Portrait — large, photo-led */}
      <div className="relative aspect-[4/5] overflow-hidden bg-forest-green-100">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.photoAlt?.trim() || member.name}
            fill
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-forest-green-600">
              <span className="font-serif text-3xl font-bold text-white">{initials}</span>
            </div>
            <p className="text-sm font-medium text-forest-green-800">Photo coming soon</p>
          </div>
        )}
      </div>

      {/* Name, role and bio */}
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="font-serif text-2xl leading-tight font-bold text-warm-gray-900">
          {member.name}
        </h3>
        <p className="mt-2 text-sm font-semibold tracking-[0.14em] text-forest-green-700 uppercase">
          {member.title}
        </p>
        <div className="mt-5 mb-5 h-px w-full bg-warm-gray-200" />
        <p className="text-base leading-[1.75] text-warm-gray-600">{member.bio}</p>
      </div>
    </article>
  );
}
