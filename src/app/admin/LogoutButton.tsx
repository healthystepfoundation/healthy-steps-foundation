'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navItemClasses } from './ui';

export default function LogoutButton(): React.JSX.Element {
  const router = useRouter();

  async function handleLogout(): Promise<void> {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className={cn(navItemClasses, 'font-medium text-white/80 hover:text-white')}
    >
      <LogOut size={18} aria-hidden="true" />
      Logout
    </button>
  );
}
