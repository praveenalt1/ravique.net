import type { ReactNode } from 'react';

interface PanelProps {
  id?: string;
  children: ReactNode;
  variant?: 'dark' | 'warm' | 'light';
  className?: string;
  label?: string;
}

/** Page section wrapper. Dark panels are inset rounded cards; light sections sit on the ambient page. */
export function Panel({ id, children, variant = 'dark', className = '', label }: PanelProps) {
  const base =
    variant === 'dark'
      ? 'panel-dark mx-3 md:mx-5'
      : variant === 'warm'
        ? 'panel-dark-warm mx-3 md:mx-5'
        : '';
  const isDark = variant === 'dark' || variant === 'warm';

  return (
    <section id={id} aria-label={label} className={`${base} ${className}`}>
      {isDark && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Subtle architectural grid inside dark panels */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 30%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 50% 45%, #000 30%, transparent 100%)'
            }}
          />
          {/* Drifting warm ember glow */}
          <div className="drift absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/[0.12] blur-[95px]" />
          <div className="float-slow absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-amber-500/[0.08] blur-[90px]" />
        </div>
      )}
      <div className={isDark ? 'relative z-10' : undefined}>{children}</div>
    </section>
  );
}

export function Container({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
