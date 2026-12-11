import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';
import { ORG } from '@/lib/constants';
import type { SiteContent } from '@/lib/cms/pages/site';

interface FooterProps {
  content: SiteContent;
}

export default function Footer({ content }: FooterProps): React.JSX.Element {
  return (
    <footer className="bg-forest-green-900 text-white">
      {/* Plain, flat footer (2026-12 polish): the blurred colour blobs and the
          gradient hairline were removed, the same call the 2026-09-21 de-AI pass
          made for the stats section. One short amber rule carries the brand. */}

      {/* Extra bottom room on phones so the fixed back-to-top button never sits on the last line */}
      <div className="container mx-auto px-6 pt-16 pb-24 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Brand */}
          <div>
            <div className="mb-8 h-0.5 w-10 bg-amber-400" />
            <Link href="/" className="mb-6 inline-block rounded-2xl" aria-label="Healthy Steps Foundation home">
              <div className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3">
                <Image
                  src="/HSF_logo.webp"
                  alt="Healthy Steps Foundation"
                  width={231}
                  height={106}
                  className="h-14 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-forest-green-200">
              {content.footerBlurb}
            </p>
          </div>

          {/* Contact */}
          <div className="md:justify-self-end md:pt-[2.625rem]">
            <h3 className="mb-3 text-xs font-semibold tracking-[0.2em] text-forest-green-300 uppercase">
              {content.footerContactHeading}
            </h3>
            <ul className="-mx-3 space-y-1">
              <li>
                <a
                  href={`mailto:${ORG.email}`}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-[0.9375rem] break-all text-white transition-colors hover:bg-white/5 hover:text-amber-300"
                >
                  <Mail size={16} className="shrink-0 text-amber-400" />
                  {ORG.email}
                </a>
              </li>
              {ORG.phone.map((num) => (
                <li key={num}>
                  <a
                    href={`tel:${num}`}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-[0.9375rem] tabular-nums text-white transition-colors hover:bg-white/5 hover:text-amber-300"
                  >
                    <Phone size={16} className="shrink-0 text-amber-400" />
                    {num}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-forest-green-300 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {ORG.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">{content.footerLegalRight}</p>
        </div>
      </div>
    </footer>
  );
}
