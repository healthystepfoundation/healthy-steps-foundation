'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, ImageIcon, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  adminFieldClasses,
  adminFieldOnTintClasses,
  tonalButtonClasses,
} from '../../ui';
import { CONTENT_ICON_OPTIONS, ContentIcon } from '@/lib/icons';
import type {
  ContentItem,
  ContentValue,
  Field,
  LeafField,
  LeafValue,
  MediaValue,
} from '@/lib/cms/types';
import MediaPicker from './MediaPicker';

function asString(value: LeafValue | undefined): string {
  return typeof value === 'string' ? value : '';
}

function asStrings(value: LeafValue | undefined): string[] {
  return Array.isArray(value) ? value : [];
}

function asMedia(value: LeafValue | undefined): MediaValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value
    : { src: '', alt: '' };
}

// ─── Media ────────────────────────────────────────────────────────────────────

function MediaInput({
  field,
  value,
  onChange,
}: {
  field: LeafField;
  value: MediaValue;
  onChange: (next: MediaValue) => void;
}): React.JSX.Element {
  const [pickerOpen, setPickerOpen] = useState(false);
  const isVideo = field.type === 'video';

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 rounded-2xl bg-warm-gray-50 p-3 ring-1 ring-warm-gray-200">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-warm-gray-100 sm:h-[90px] sm:w-[120px]">
          {value.src && !isVideo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value.src} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-warm-gray-500">
              <ImageIcon size={22} aria-hidden="true" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-warm-gray-800">
            {value.src ? decodeURIComponent(value.src.split('/').pop() ?? '') : 'No file chosen'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={(): void => setPickerOpen(true)}
              className={tonalButtonClasses}
            >
              {value.src ? 'Change' : 'Choose'} {isVideo ? 'video' : 'photo'}
            </button>
          </div>
        </div>
      </div>

      {/* Video has no alt text — the poster image carries the description. */}
      {!isVideo && (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-warm-gray-700">
            Photo description (for screen readers and search engines)
          </span>
          <input
            type="text"
            value={value.alt}
            onChange={(e): void => onChange({ ...value, alt: e.target.value })}
            className={adminFieldClasses}
            placeholder="Describe what is happening in the photo"
          />
        </label>
      )}

      <MediaPicker
        open={pickerOpen}
        kind={isVideo ? 'video' : 'image'}
        onClose={(): void => setPickerOpen(false)}
        onSelect={(src): void => onChange({ ...value, src })}
        selected={value.src}
      />
    </div>
  );
}

// ─── Repeatable plain strings ─────────────────────────────────────────────────

function StringsInput({
  field,
  value,
  onChange,
}: {
  field: Extract<LeafField, { type: 'strings' }>;
  value: string[];
  onChange: (next: string[]) => void;
}): React.JSX.Element {
  function update(index: number, next: string): void {
    onChange(value.map((entry, i) => (i === index ? next : entry)));
  }
  function move(index: number, delta: number): void {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    const [row] = next.splice(index, 1);
    next.splice(target, 0, row ?? '');
    onChange(next);
  }

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="space-y-3 rounded-2xl bg-warm-gray-50 p-3 sm:p-4">
          {value.map((entry, index) => (
            <div key={index} className="flex flex-col gap-2 sm:flex-row sm:items-start">
              {field.input === 'text' ? (
                <input
                  type="text"
                  value={entry}
                  onChange={(e): void => update(index, e.target.value)}
                  className={adminFieldOnTintClasses}
                />
              ) : (
                <textarea
                  value={entry}
                  rows={3}
                  onChange={(e): void => update(index, e.target.value)}
                  className={cn(adminFieldOnTintClasses, 'leading-relaxed')}
                />
              )}
              <div className="flex shrink-0 justify-end gap-1.5 sm:pt-1">
                <RowButton label="Move up" onClick={(): void => move(index, -1)} disabled={index === 0}>
                  <ChevronUp size={16} />
                </RowButton>
                <RowButton
                  label="Move down"
                  onClick={(): void => move(index, 1)}
                  disabled={index === value.length - 1}
                >
                  <ChevronDown size={16} />
                </RowButton>
                <RowButton
                  label={`Delete ${field.itemNoun}`}
                  danger
                  onClick={(): void => onChange(value.filter((_, i) => i !== index))}
                >
                  <Trash2 size={16} />
                </RowButton>
              </div>
            </div>
          ))}
        </div>
      )}
      <AddButton label={`Add ${field.itemNoun}`} onClick={(): void => onChange([...value, ''])} />
    </div>
  );
}

// ─── Leaf dispatch ────────────────────────────────────────────────────────────

function LeafInput({
  field,
  value,
  onChange,
}: {
  field: LeafField;
  value: LeafValue | undefined;
  onChange: (next: LeafValue) => void;
}): React.JSX.Element {
  switch (field.type) {
    case 'text':
      return (
        <input
          type="text"
          value={asString(value)}
          placeholder={field.placeholder}
          onChange={(e): void => onChange(e.target.value)}
          className={adminFieldClasses}
        />
      );

    case 'textarea':
      return (
        <textarea
          value={asString(value)}
          rows={field.rows ?? 4}
          onChange={(e): void => onChange(e.target.value)}
          className={cn(adminFieldClasses, 'leading-relaxed')}
        />
      );

    case 'select':
      return (
        <select
          value={asString(value)}
          onChange={(e): void => onChange(e.target.value)}
          className={adminFieldClasses}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );

    case 'icon':
      return (
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-green-50 text-forest-green-700">
            <ContentIcon name={asString(value)} size={18} />
          </span>
          <select
            value={asString(value)}
            onChange={(e): void => onChange(e.target.value)}
            className={adminFieldClasses}
          >
            {CONTENT_ICON_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      );

    case 'strings':
      return <StringsInput field={field} value={asStrings(value)} onChange={onChange} />;

    case 'image':
    case 'video':
      return <MediaInput field={field} value={asMedia(value)} onChange={onChange} />;
  }
}

// ─── Repeatable groups ────────────────────────────────────────────────────────

function ListInput({
  field,
  value,
  onChange,
}: {
  field: Extract<Field, { type: 'list' }>;
  value: ContentItem[];
  onChange: (next: ContentItem[]) => void;
}): React.JSX.Element {
  function updateRow(index: number, key: string, next: LeafValue): void {
    onChange(value.map((row, i) => (i === index ? { ...row, [key]: next } : row)));
  }
  function move(index: number, delta: number): void {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    const [row] = next.splice(index, 1);
    if (row) next.splice(target, 0, row);
    onChange(next);
  }

  const atMin = value.length <= (field.min ?? 0);
  const atMax = field.max !== undefined && value.length >= field.max;

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="space-y-3 rounded-2xl bg-warm-gray-50 p-2 sm:p-3">
          {value.map((row, index) => {
            const title = asString(row[field.titleKey]) || `${field.itemNoun} ${index + 1}`;
            return (
              <div key={index} className="rounded-xl bg-white shadow-soft">
                <div className="flex min-h-14 items-center gap-1.5 border-b border-warm-gray-100 py-2 pr-2 pl-4">
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-warm-gray-900">
                    {title}
                  </span>
                  <RowButton label="Move up" onClick={(): void => move(index, -1)} disabled={index === 0}>
                    <ChevronUp size={16} />
                  </RowButton>
                  <RowButton
                    label="Move down"
                    onClick={(): void => move(index, 1)}
                    disabled={index === value.length - 1}
                  >
                    <ChevronDown size={16} />
                  </RowButton>
                  <RowButton
                    label={`Delete ${field.itemNoun}`}
                    danger
                    disabled={atMin}
                    onClick={(): void => onChange(value.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={16} />
                  </RowButton>
                </div>

                <div className="space-y-5 p-4 sm:p-5">
                  {field.fields.map((subField) => (
                    <div key={subField.key}>
                      <span className="mb-2 block text-sm font-semibold text-warm-gray-800">
                        {subField.label}
                      </span>
                      <LeafInput
                        field={subField}
                        value={row[subField.key]}
                        onChange={(next): void => updateRow(index, subField.key, next)}
                      />
                      {subField.help && (
                        <p className="mt-2 text-sm text-warm-gray-600">{subField.help}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!atMax && (
        <AddButton
          label={`Add ${field.itemNoun}`}
          onClick={(): void => onChange([...value, { ...field.blank }])}
        />
      )}
    </div>
  );
}

// ─── Shared bits ──────────────────────────────────────────────────────────────

function RowButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-warm-gray-700 ring-1 ring-warm-gray-200 transition-colors duration-150 sm:h-10 sm:w-10',
        'disabled:cursor-not-allowed disabled:opacity-40',
        danger
          ? 'hover:text-error hover:ring-error'
          : 'hover:text-forest-green-700 hover:ring-forest-green-400',
      )}
    >
      {children}
    </button>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      className={tonalButtonClasses}
    >
      <Plus size={16} aria-hidden="true" />
      {label}
    </button>
  );
}

// ─── Top-level field ──────────────────────────────────────────────────────────

interface FieldInputProps {
  field: Field;
  value: ContentValue;
  onChange: (next: ContentValue) => void;
  /** True when the value still matches the copy that ships in code. */
  isOriginal: boolean;
  onReset: () => void;
}

export default function FieldInput({
  field,
  value,
  onChange,
  isOriginal,
  onReset,
}: FieldInputProps): React.JSX.Element {
  return (
    <div>
      <div className="mb-2 flex min-h-8 items-center justify-between gap-3">
        <span className="text-sm font-semibold text-warm-gray-800">{field.label}</span>
        {!isOriginal && (
          <button
            type="button"
            onClick={onReset}
            className="-my-2 -mr-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-warm-gray-600 transition-colors hover:text-forest-green-700"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reset to original
          </button>
        )}
      </div>

      {field.type === 'list' ? (
        <ListInput
          field={field}
          value={Array.isArray(value) && typeof value[0] !== 'string' ? (value as ContentItem[]) : []}
          onChange={onChange}
        />
      ) : (
        <LeafInput field={field} value={value as LeafValue} onChange={onChange} />
      )}

      {field.help && <p className="mt-2 text-sm text-warm-gray-600">{field.help}</p>}
    </div>
  );
}
