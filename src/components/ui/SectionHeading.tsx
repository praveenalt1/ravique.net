import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
  className = ''
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <Reveal
      className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
    >
      <span className={`eyebrow ${dark ? 'text-orange-300' : 'text-orange-600'}`}>{eyebrow}</span>
      <h2
        className={`mt-4 text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-mist' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
