'use client';

import { motion } from 'framer-motion';

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export default function FadeUp({
  children,
  className,
  delay = 0,
  duration = 0.7,
}: FadeUpProps): React.JSX.Element {
  // A short rise on a strong deceleration curve (the site's --ease-out-ui):
  // content arrives quickly and settles, rather than drifting the whole way.
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.23, 1, 0.32, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
