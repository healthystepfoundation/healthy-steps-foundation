'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Receipt } from 'lucide-react';
import { cn } from '@/lib/utils';
import LogoutButton from './LogoutButton';
import { adminContainerClasses, navItemClasses } from './ui';

const TABS = [
  { href: '/admin/content', label: 'Site Content', icon: FileText },
  { href: '/admin/donations', label: 'Donations', icon: Receipt },
];

/** Shared admin chrome so the two sections of the admin feel like one tool. */
export default function AdminNav(): React.JSX.Element {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 bg-forest-green-900">
      <div className={cn(adminContainerClasses, 'flex h-16 items-center justify-between gap-3')}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 shrink-0 items-center rounded-xl bg-white px-2">
            <Image
              src="/HSF_logo.webp"
              alt="Healthy Steps Foundation"
              width={1848}
              height={851}
              priority
              className="h-7 w-auto"
            />
          </span>
          <span className="hidden font-serif text-lg font-bold text-white sm:inline">Admin</span>
        </div>

        <div className="flex h-16 items-stretch">
          <nav className="flex items-stretch" aria-label="Admin sections">
            {TABS.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    navItemClasses,
                    active ? 'font-bold text-white' : 'font-medium text-white/80 hover:text-white',
                  )}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-amber-400 sm:inset-x-4"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
          <span className="my-5 hidden w-px bg-white/15 sm:block" aria-hidden="true" />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
