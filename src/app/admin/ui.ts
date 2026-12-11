/**
 * Shared class strings for the staff admin, so every admin screen uses the same
 * field, button and pill chrome. Kept here (not in components/ui) because the
 * admin is a calmer, denser tool than the public site and must not restyle it.
 *
 * `cn()` does not merge conflicting Tailwind classes, so these are complete
 * strings: pick the right one rather than overriding parts of it.
 */

const fieldBase =
  'block w-full min-h-[52px] sm:min-h-12 rounded-xl border border-warm-gray-200 px-4 py-3 ' +
  'text-base sm:text-[15px] text-warm-gray-900 placeholder:text-warm-gray-500 ' +
  'transition-colors duration-150 hover:border-warm-gray-300 ' +
  'focus:border-forest-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-green-600';

/** Filled field on a white card. */
export const adminFieldClasses = `${fieldBase} bg-warm-gray-50`;

/** Field sitting inside an already-tinted panel, so it stays distinguishable. */
export const adminFieldOnTintClasses = `${fieldBase} bg-white`;

/** Secondary action: green word on a green tint. */
export const tonalButtonClasses =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest-green-50 px-5 ' +
  'text-sm font-semibold text-forest-green-700 transition-colors duration-150 ' +
  'hover:bg-forest-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-forest-green-600 disabled:cursor-not-allowed disabled:opacity-50';

/** Small status word on a tint. Pair with one of the tone classes below. */
export const pillClasses =
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold';
export const pillPositive = 'bg-forest-green-50 text-forest-green-700';
export const pillNeutral = 'bg-warm-gray-100 text-warm-gray-700';
export const pillPending = 'bg-amber-50 text-amber-900';

/** App-bar item: icon over word on phones, icon beside word from `sm`. */
export const navItemClasses =
  'relative flex h-16 min-w-11 flex-col items-center justify-center gap-0.5 whitespace-nowrap px-2 ' +
  'text-[11px] leading-tight transition-colors duration-150 ' +
  'sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ' +
  'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-400';

/** Page gutter + width shared by every signed-in admin screen. */
export const adminContainerClasses = 'mx-auto w-full max-w-7xl px-4 sm:px-8';
