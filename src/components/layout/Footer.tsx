import type { ReactNode } from 'react';
import { FOOTER_COLUMNS, SITE, SOCIALS } from '../../data/content';
import { Logo } from '../ui/Logo';

const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.2 16.16 8.2C14.37 8.2 13.48 9.18 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.58 7.19A2.75 2.75 0 0 0 19.65 5.24C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.65.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.92 1.96 12.5 1.96 12.5s0 3.58.46 5.31a2.75 2.75 0 0 0 1.93 1.95C6.07 20.22 12 20.22 12 20.22s5.93 0 7.65-.46a2.75 2.75 0 0 0 1.93-1.95c.46-1.73.46-5.31.46-5.31s0-3.58-.46-5.31ZM10 15.75V9.25L15.65 12.5L10 15.75Z"
      />
    </svg>
  ),
  Pinterest: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.327-.087-.792-.166-2.008.035-2.874.182-.781 1.174-4.976 1.174-4.976s-.3-.599-.3-1.486c0-1.392.807-2.431 1.812-2.431.855 0 1.268.642 1.268 1.411 0 .859-.547 2.144-.83 3.335-.236.998.5 1.811 1.484 1.811 1.781 0 3.15-1.878 3.15-4.588 0-2.399-1.724-4.077-4.186-4.077-2.851 0-4.525 2.139-4.525 4.35 0 .861.331 1.785.745 2.287a.3.3 0 0 1 .069.287c-.076.316-.244.998-.278 1.138-.044.183-.146.222-.337.133-1.258-.586-2.044-2.425-2.044-3.903 0-3.178 2.309-6.096 6.656-6.096 3.495 0 6.211 2.49 6.211 5.818 0 3.471-2.189 6.265-5.228 6.265-1.021 0-1.981-.53-2.31-1.157l-.628 2.395c-.227.875-.842 1.972-1.254 2.642.944.292 1.946.45 2.987.45 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2Z" />
    </svg>
  ),
  'X (Twitter)': (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  ),
  Medium: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <ellipse cx="6.5" cy="12" rx="5.5" ry="5.5" />
      <ellipse cx="15.7" cy="12" rx="2.75" ry="5.1" />
      <ellipse cx="21.1" cy="12" rx="1.2" ry="4.5" />
    </svg>
  ),
  Crunchbase: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="12"
        fontWeight="800"
        fontFamily="Manrope, system-ui, sans-serif"
        letterSpacing="-0.5"
      >
        cb
      </text>
    </svg>
  ),
  F6S: (
    <svg viewBox="0 0 28 24" className="h-4 w-5 fill-current" aria-hidden="true">
      <text
        x="14"
        y="15.5"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="Manrope, system-ui, sans-serif"
        letterSpacing="-0.3"
      >
        F6S
      </text>
    </svg>
  )
};

export function Footer() {
  return (
    <footer className="mx-3 mt-6 rounded-t-[28px] bg-ink text-white md:mx-5 md:rounded-t-[32px]">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              AI model API and inference gateway management. One workspace for model APIs,
              endpoints, API clients, gateway configurations and usage records.
            </p>
            <p className="mt-5 text-sm text-mist">
              <a href={SITE.url} className="underline-offset-4 transition hover:text-white hover:underline">
                ravique.net
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="font-display text-sm font-bold text-white">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => {
                    const resolvedHref =
                      l.href.startsWith('#') &&
                      typeof window !== 'undefined' &&
                      window.location.pathname !== '/'
                        ? `/${l.href}`
                        : l.href;
                    return (
                      <li key={l.label}>
                        <a
                          href={resolvedHref}
                          className="text-sm text-mist transition hover:text-white"
                        >
                          {l.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2.5" aria-label="Social media">
            {SOCIALS.map((s) => {
              const isExternal = s.href.startsWith('http');
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    title={s.label}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={isExternal ? s.label : `${s.label} (profile link coming soon)`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/60 hover:bg-brand-gradient hover:text-white hover:shadow-glow"
                  >
                    {SOCIAL_ICONS[s.label] ?? (
                      <span className="text-xs font-bold">{s.label.slice(0, 2)}</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-mist">© 2026 Ravique. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
