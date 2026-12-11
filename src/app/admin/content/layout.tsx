import { cn } from '@/lib/utils';
import AdminNav from '../AdminNav';
import { adminContainerClasses } from '../ui';

export default function ContentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <div>
      <AdminNav />
      <main className={cn(adminContainerClasses, 'py-8 sm:py-12')}>{children}</main>
    </div>
  );
}
