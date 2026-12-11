import { cn } from '@/lib/utils';
import AdminNav from '../AdminNav';
import PageHeader from '../PageHeader';
import { adminContainerClasses } from '../ui';

export default function DonationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <div>
      <AdminNav />
      <main className={cn(adminContainerClasses, 'py-8 sm:py-12')}>
        <PageHeader title="Donation Records" />
        {children}
      </main>
    </div>
  );
}
