'use client';

import { MotionConfig } from 'framer-motion';

/**
 * One place that tells every framer-motion animation on the marketing site to
 * honour the visitor's "reduce motion" setting. With `reducedMotion="user"`,
 * movement (y, x, scale) is dropped for those visitors while opacity fades
 * still play, so content still appears gently instead of jumping in.
 *
 * The CSS block at the end of globals.css covers CSS transitions; this covers
 * the JavaScript-driven ones, which that block cannot reach.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
