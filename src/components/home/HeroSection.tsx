'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import type { HomeContent } from '@/lib/cms/pages/home';

const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.09, ease: [0.23, 1, 0.32, 1] as const },
  }),
};

export default function HeroSection({ content }: { content: HomeContent }): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Photo drifts slower than the page — depth without a jarring parallax jump.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '14%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduceMotion ? 1 : 0]);

  return (
    <section
      ref={ref}
      className="grain-overlay relative flex min-h-[92svh] items-center overflow-hidden bg-forest-green-900 lg:min-h-[96vh] lg:items-end"
    >
      {/* Full-bleed background photo */}
      {/* Taller than the section so the parallax drift never exposes a bare edge */}
      <motion.div style={{ y: imageY }} className="absolute inset-x-0 top-0 h-[116%]">
        <Image
          src={content.heroImage.src}
          alt={content.heroImage.alt}
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Layered gradients — dark enough behind the text, light enough that the
          photo keeps its real colour instead of a green wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-green-900/90 via-forest-green-900/50 to-forest-green-900/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-green-900/60 via-transparent to-forest-green-900/20" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 container mx-auto px-6 py-28 sm:py-32 lg:pb-28"
      >
        <div className="max-w-xl lg:max-w-4xl">
          <div className="mb-6 h-0.5 w-12 bg-amber-400" />
          {/* Headline */}
          <motion.h1
            custom={0}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mb-6 font-serif text-[2.6rem] leading-[1.04] font-black tracking-tight text-white sm:mb-8 sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            {content.heroHeadline}
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            custom={1}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mb-8 max-w-xl text-[1.0625rem] leading-relaxed text-white/90 sm:mb-10 sm:text-xl"
          >
            {content.heroLead}
          </motion.p>

          {/* CTA */}
          <motion.div
            custom={2}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4 sm:flex-row"
          >
            <ButtonLink href={content.heroDonateHref} size="lg" className="w-full sm:w-auto">
              {content.heroDonateLabel}
            </ButtonLink>
          </motion.div>

          {/* Trust indicators — a quiet line of text, not a row of chips. Every
              item carries its own dot, so when the line wraps on a phone no row
              starts with a stray separator. Two tidy columns on small phones. */}
          <motion.ul
            custom={3}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/80 sm:mt-12 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6"
          >
            {content.heroTrustPoints.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-snug">
                {/* Pinned to the first line's middle, so a wrapped item keeps its dot at the top */}
                <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
