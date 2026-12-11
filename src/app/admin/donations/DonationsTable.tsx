'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatCurrency, cn } from '@/lib/utils';
import { FUND_LABELS } from '@/lib/constants';
import type { DonationRecord } from '@/types';
import { pillClasses, pillPending, pillPositive } from '../ui';

export default function DonationsTable({
  donations,
}: {
  donations: DonationRecord[];
}): React.JSX.Element {
  const router = useRouter();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function markReceived(id: string): Promise<void> {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/donations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'received' }),
      });
      if (res.ok) router.refresh();
    } finally {
      setUpdatingId(null);
    }
  }

  if (donations.length === 0) {
    return (
      <p className="rounded-3xl bg-white p-6 text-warm-gray-600 shadow-soft sm:p-8">
        No donation pledges yet.
      </p>
    );
  }

  function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function statusPill(d: DonationRecord): React.JSX.Element {
    return (
      <span className={cn(pillClasses, d.status === 'received' ? pillPositive : pillPending)}>
        {d.status === 'received' ? 'Received' : 'Pledged'}
      </span>
    );
  }

  function markButton(d: DonationRecord): React.JSX.Element | null {
    if (d.status !== 'pledged') return null;
    return (
      <button
        type="button"
        onClick={() => markReceived(d.id)}
        disabled={updatingId === d.id}
        className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-forest-green-50 px-4 text-xs font-semibold text-forest-green-700 transition-colors hover:bg-forest-green-100 disabled:opacity-50 sm:min-h-9"
      >
        {updatingId === d.id ? 'Saving...' : 'Mark received'}
      </button>
    );
  }

  const th = 'h-12 lg:sticky lg:top-16 lg:z-10 bg-warm-gray-50 px-4 text-xs font-semibold tracking-wider text-warm-gray-600 uppercase';

  return (
    <>
      {/* Phones: each pledge as a stacked row — a 9-column table cannot fit 360px. */}
      <ul className="divide-y divide-warm-gray-100 rounded-3xl bg-white px-4 shadow-soft sm:hidden">
        {donations.map((d) => (
          <li key={d.id} className="py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-semibold text-warm-gray-900">{d.firstName} {d.lastName}</div>
                <div className="truncate text-sm text-warm-gray-600">{d.email}</div>
              </div>
              <div className="shrink-0 text-right font-semibold text-warm-gray-900 tabular-nums">
                {formatCurrency(d.totalAmount)}
              </div>
            </div>
            <div className="mt-2 text-sm text-warm-gray-600">
              <span className="font-mono text-xs">{d.invoiceNumber}</span>
              {' · '}{formatDate(d.createdAt)}
              {' · '}{d.method === 'swift' ? 'SWIFT' : 'US Check'}
              {' · '}<span className="capitalize">{d.donationType === 'recurring' ? `Recurring (${d.recurringFrequency})` : 'One-time'}</span>
              {' · '}{FUND_LABELS[d.fund] ?? d.fund}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              {statusPill(d)}
              {markButton(d)}
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden rounded-3xl bg-white shadow-soft sm:block sm:overflow-x-auto lg:overflow-visible">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className={cn(th, 'rounded-tl-3xl pl-6')}>Invoice #</th>
              <th className={th}>Date</th>
              <th className={th}>Donor</th>
              <th className={th}>Method</th>
              <th className={th}>Type</th>
              <th className={th}>Fund</th>
              <th className={cn(th, 'text-right')}>Total</th>
              <th className={th}>Status</th>
              <th className={cn(th, 'rounded-tr-3xl pr-6')} />
            </tr>
          </thead>
          <tbody className="divide-y divide-warm-gray-100">
            {donations.map((d) => (
              <tr key={d.id} className="transition-colors hover:bg-warm-gray-50">
                <td className="h-14 py-3 pr-4 pl-6 font-mono text-xs text-warm-gray-600">{d.invoiceNumber}</td>
                <td className="px-4 py-3 text-warm-gray-700 whitespace-nowrap">
                  {formatDate(d.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-warm-gray-900">{d.firstName} {d.lastName}</div>
                  <div className="text-xs text-warm-gray-600">{d.email}</div>
                </td>
                <td className="px-4 py-3 text-warm-gray-700 capitalize">{d.method === 'swift' ? 'SWIFT' : 'US Check'}</td>
                <td className="px-4 py-3 text-warm-gray-700 capitalize">
                  {d.donationType === 'recurring' ? `Recurring (${d.recurringFrequency})` : 'One-time'}
                </td>
                <td className="px-4 py-3 text-warm-gray-700">{FUND_LABELS[d.fund] ?? d.fund}</td>
                <td className="px-4 py-3 text-right font-semibold text-warm-gray-900 tabular-nums whitespace-nowrap">
                  {formatCurrency(d.totalAmount)}
                </td>
                <td className="px-4 py-3">{statusPill(d)}</td>
                <td className="py-3 pr-6 pl-4 text-right">{markButton(d)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
