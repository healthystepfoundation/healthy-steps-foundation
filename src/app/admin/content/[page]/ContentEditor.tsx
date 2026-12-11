'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HIDDEN_SECTIONS_KEY, valuesEqual } from '@/lib/cms/merge';
import type { ContentValue, PageContent, PageSchema } from '@/lib/cms/types';
import FieldInput from './FieldInput';
import PageHeader from '../../PageHeader';
import { pillClasses, pillNeutral, pillPositive, tonalButtonClasses } from '../../ui';

interface ContentEditorProps {
  schema: PageSchema;
  initial: PageContent;
}

type Status = 'idle' | 'saving' | 'saved' | 'error';

export default function ContentEditor({ schema, initial }: ContentEditorProps): React.JSX.Element {
  const [content, setContent] = useState<PageContent>(initial);
  /** What is currently saved — the comparison point for "unsaved changes". */
  const [baseline, setBaseline] = useState<PageContent>(initial);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [openGroups, setOpenGroups] = useState<string[]>(
    schema.groups[0] ? [schema.groups[0].id] : [],
  );

  const dirty = useMemo(
    () => {
      const fieldsDirty = schema.groups.flatMap((g) => g.fields).some((field) => {
        const current = content[field.key];
        const saved = baseline[field.key];
        if (current === undefined || saved === undefined) return current !== saved;
        return !valuesEqual(current, saved);
      });
      const hiddenDirty = !valuesEqual(
        content[HIDDEN_SECTIONS_KEY] ?? [],
        baseline[HIDDEN_SECTIONS_KEY] ?? [],
      );
      return fieldsDirty || hiddenDirty;
    },
    [content, baseline, schema],
  );

  // Leaving with unsaved edits loses them — this is the only guard against that.
  useEffect(() => {
    if (!dirty) return;
    function warn(event: BeforeUnloadEvent): void {
      event.preventDefault();
    }
    window.addEventListener('beforeunload', warn);
    return (): void => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const setField = useCallback((key: string, value: ContentValue): void => {
    setContent((prev) => ({ ...prev, [key]: value }));
    setStatus('idle');
  }, []);

  const hiddenSections = useMemo(() => {
    const raw = content[HIDDEN_SECTIONS_KEY];
    return Array.isArray(raw) ? (raw as string[]) : [];
  }, [content]);

  const toggleSectionHidden = useCallback((groupId: string): void => {
    setContent((prev) => {
      const raw = prev[HIDDEN_SECTIONS_KEY];
      const current = Array.isArray(raw) ? (raw as string[]) : [];
      const next = current.includes(groupId)
        ? current.filter((id) => id !== groupId)
        : [...current, groupId];
      return { ...prev, [HIDDEN_SECTIONS_KEY]: next };
    });
    setStatus('idle');
  }, []);

  async function handleSave(): Promise<void> {
    setStatus('saving');
    setError(null);
    try {
      const res = await fetch(`/api/admin/content/${schema.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      const json = (await res.json()) as { success: boolean; error?: string };

      if (!json.success) {
        setError(json.error ?? 'The save failed. Please try again.');
        setStatus('error');
        return;
      }
      setBaseline(content);
      setStatus('saved');
    } catch {
      setError("We couldn't reach the server. Please try again.");
      setStatus('error');
    }
  }

  function toggleGroup(id: string): void {
    setOpenGroups((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
  }

  const allOpen = openGroups.length === schema.groups.length;

  /** Section index: open the chosen section (existing open state) and bring it into view. */
  function jumpToGroup(id: string): void {
    setOpenGroups((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame((): void => {
      document
        .getElementById(`section-${id}`)
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }

  return (
    <div className="pb-32 lg:pb-0">
      <PageHeader
        back={
          <Link
            href="/admin/content"
            className="-ml-1 inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-sm font-semibold text-warm-gray-700 transition-colors hover:text-forest-green-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All pages
          </Link>
        }
        title={schema.label}
        description={schema.description}
        actions={
          <a href={schema.path} target="_blank" rel="noreferrer" className={tonalButtonClasses}>
            View page
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        }
      />

      <div className="lg:grid lg:grid-cols-12 lg:gap-10">
        {/* Section index — laptop only; reuses the section labels and the open state. */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label={`${schema.label} sections`} className="lg:sticky lg:top-24">
            <ul className="space-y-1">
              {schema.groups.map((group) => {
                const open = openGroups.includes(group.id);
                const hidden = hiddenSections.includes(group.id);
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      onClick={(): void => jumpToGroup(group.id)}
                      className={cn(
                        'relative flex min-h-11 w-full items-center rounded-xl py-2 pr-3 pl-4 text-left text-sm transition-colors duration-150 hover:bg-white',
                        open ? 'font-semibold text-warm-gray-900' : 'font-medium text-warm-gray-700',
                        hidden && 'line-through decoration-warm-gray-400',
                      )}
                    >
                      {open && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 bottom-2.5 left-1 w-[3px] rounded-full bg-amber-500"
                        />
                      )}
                      {group.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          <div className="max-w-[820px]">
            <button
              type="button"
              onClick={(): void =>
                setOpenGroups(allOpen ? [] : schema.groups.map((group) => group.id))
              }
              className="mb-3 inline-flex min-h-11 items-center text-sm font-semibold text-forest-green-700 transition-colors hover:text-forest-green-800"
            >
              {allOpen ? 'Collapse all sections' : 'Open all sections'}
            </button>

            <div className="space-y-4">
              {schema.groups.map((group) => {
                const open = openGroups.includes(group.id);
                const hidden = hiddenSections.includes(group.id);
                const changed = group.fields.filter((field) => {
                  const value = content[field.key];
                  const original = schema.defaults[field.key];
                  return value !== undefined && original !== undefined && !valuesEqual(value, original);
                }).length;

                return (
                  <section
                    key={group.id}
                    id={`section-${group.id}`}
                    className={cn(
                      'scroll-mt-24 overflow-hidden rounded-3xl shadow-soft',
                      hidden ? 'bg-warm-gray-50 outline-2 outline-dashed outline-warm-gray-300' : 'bg-white',
                    )}
                  >
                    <h2>
                      <button
                        type="button"
                        onClick={(): void => toggleGroup(group.id)}
                        aria-expanded={open}
                        className="flex min-h-14 w-full items-center gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-warm-gray-50 sm:px-7 sm:py-5"
                      >
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              'block text-base font-semibold sm:text-lg',
                              hidden ? 'text-warm-gray-600 line-through decoration-warm-gray-400' : 'text-warm-gray-900',
                            )}
                          >
                            {group.label}
                          </span>
                          {group.description && (
                            <span className="mt-1 block text-sm text-warm-gray-600">
                              {group.description}
                            </span>
                          )}
                        </span>
                        {hidden && (
                          <span className={cn(pillClasses, pillNeutral, 'shrink-0')}>
                            <EyeOff size={12} aria-hidden="true" />
                            Removed from page
                          </span>
                        )}
                        {changed > 0 && !hidden && (
                          <span className={cn(pillClasses, pillPositive, 'shrink-0')}>
                            {changed} changed
                          </span>
                        )}
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm-gray-100 text-warm-gray-700">
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className={cn(
                              'transition-transform duration-300',
                              open && 'rotate-180',
                            )}
                          />
                        </span>
                      </button>
                    </h2>

                    {open && (
                      <div className="space-y-7 border-t border-warm-gray-100 px-5 py-6 sm:px-7 sm:pb-8">
                        {group.removable && (
                          <div
                            className={cn(
                              'flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm',
                              hidden
                                ? 'bg-warm-gray-100 text-warm-gray-700'
                                : 'bg-forest-green-50 text-forest-green-800',
                            )}
                          >
                            <span>
                              {hidden
                                ? 'This section is removed from the page. Its text and photos are kept, so you can bring it back any time.'
                                : 'This section is shown on the page.'}
                            </span>
                            <button
                              type="button"
                              onClick={(): void => toggleSectionHidden(group.id)}
                              className={cn(
                                'inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors duration-150',
                                hidden
                                  ? 'bg-forest-green-700 text-white hover:bg-forest-green-800'
                                  : 'bg-white text-warm-gray-700 shadow-soft hover:text-warm-gray-900',
                              )}
                            >
                              {hidden ? <Eye size={15} aria-hidden="true" /> : <EyeOff size={15} aria-hidden="true" />}
                              {hidden ? 'Put back on the page' : 'Remove from page'}
                            </button>
                          </div>
                        )}
                        {group.fields.map((field) => {
                          const value = content[field.key] ?? '';
                          const original = schema.defaults[field.key] ?? '';
                          return (
                            <FieldInput
                              key={field.key}
                              field={field}
                              value={value}
                              onChange={(next): void => setField(field.key, next)}
                              isOriginal={valuesEqual(value, original)}
                              onReset={(): void => setField(field.key, original)}
                            />
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Save bar — pinned so it is reachable from anywhere in a long form.
                Phones: fixed to the screen bottom. Laptop: sticks to the bottom of the
                form column, so it spans exactly the column it saves. */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-warm-gray-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-float lg:sticky lg:bottom-6 lg:mt-8 lg:rounded-2xl lg:border">
              <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-6 lg:py-4">
                <p className="min-w-0 text-sm" aria-live="polite">
                  {status === 'error' ? (
                    <span className="text-error">{error}</span>
                  ) : status === 'saved' && !dirty ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-forest-green-700">
                      <Check size={15} aria-hidden="true" />
                      Saved. The live page is updating now
                    </span>
                  ) : dirty ? (
                    <span className="font-medium text-warm-gray-800">You have unsaved changes</span>
                  ) : (
                    <span className="text-warm-gray-600">No changes yet</span>
                  )}
                </p>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={!dirty || status === 'saving'}
                  className="min-h-12 shrink-0 rounded-full bg-amber-400 px-7 text-[15px] font-bold text-warm-gray-900 transition-colors duration-150 hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:bg-warm-gray-100 disabled:text-warm-gray-600"
                >
                  {status === 'saving' ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
