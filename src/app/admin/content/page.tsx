import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ChevronRight, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ADMIN_SESSION_COOKIE, verifySessionToken } from '@/lib/admin-auth';
import { getAllEditStates } from '@/lib/cms/content';
import { groupedPageSchemas } from '@/lib/cms/registry';
import PageHeader from '../PageHeader';
import { pillClasses, pillNeutral, pillPositive } from '../ui';

export const metadata = { title: 'Site Content' };

// Always reflect what is actually saved right now, not a cached snapshot.
export const dynamic = 'force-dynamic';

function formatUpdated(iso: string | null): string {
  if (!iso) return 'Not edited yet';
  return `Last edited ${new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })}`;
}

export default async function ContentIndexPage(): Promise<React.JSX.Element> {
  // Defense in depth: middleware already gates this route, re-check here too.
  const cookieStore = await cookies();
  if (!(await verifySessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value))) {
    redirect('/admin/login');
  }

  const connected = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const states = await getAllEditStates();
  const groups = groupedPageSchemas();

  const [primary, ...secondary] = groups;

  function renderGroup(group: (typeof groups)[number]): React.JSX.Element {
    return (
      <section key={group.label}>
        <h2 className="mb-3 px-1 text-xs font-semibold tracking-[0.2em] text-warm-gray-600 uppercase">
          {group.label}
        </h2>
        <ul className="divide-y divide-warm-gray-100 rounded-3xl bg-white px-2 py-2 shadow-soft sm:px-3">
          {group.schemas.map((schema) => {
            const state = states[schema.slug] ?? { editedFields: 0, updatedAt: null };
            return (
              <li key={schema.slug}>
                <Link
                  href={`/admin/content/${schema.slug}`}
                  className="group my-1 flex min-h-16 items-center gap-3 rounded-2xl px-3 py-3 transition-colors duration-150 hover:bg-warm-gray-50 sm:gap-4 sm:px-4"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold text-warm-gray-900">
                        {schema.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-warm-gray-600">
                        {schema.description}
                      </span>
                    </span>
                    <span
                      className={cn(
                        pillClasses,
                        'self-start sm:self-auto',
                        state.updatedAt ? pillPositive : pillNeutral,
                      )}
                    >
                      {formatUpdated(state.updatedAt)}
                      {state.editedFields > 0 && ` · ${state.editedFields} changed`}
                    </span>
                  </span>
                  <ChevronRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-warm-gray-500 transition-colors group-hover:text-forest-green-700"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <div>
      <PageHeader
        title="Site Content"
        description="Choose a page to change its words and photos. Edits go live as soon as you save."
      />

      {!connected && (
        <div className="mb-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <TriangleAlert size={20} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
          <div className="text-sm text-warm-gray-700">
            <p className="font-semibold text-warm-gray-900">The content database is not connected</p>
            <p className="mt-1">
              You can look around, but saving will fail until the Supabase details are added to the
              site&apos;s settings. The site is showing the wording it was built with.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {primary && <div className="lg:col-span-7">{renderGroup(primary)}</div>}
        {secondary.length > 0 && (
          <div className="space-y-10 lg:col-span-5">{secondary.map(renderGroup)}</div>
        )}
      </div>
    </div>
  );
}
