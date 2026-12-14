import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'dark' | 'outline';

interface ButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  variant?: Variant;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const styles: Record<Variant, string> = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  dark: 'btn-dark',
  outline: 'btn-outline'
};

export function Button({
  href,
  target,
  rel,
  variant = 'primary',
  children,
  arrow = false,
  className = '',
  onClick,
  type = 'button',
  disabled
}: ButtonProps) {
  const cls = `group ${styles[variant]} ${disabled ? 'pointer-events-none opacity-60' : ''} ${className}`;
  const hasSheen = variant === 'primary' || variant === 'dark';
  const content = (
    <>
      {hasSheen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[140%]"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowUpRight
          className="relative h-3.5 w-3.5 stroke-[2.3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? rel ?? 'noopener noreferrer' : rel}
        className={cls}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
