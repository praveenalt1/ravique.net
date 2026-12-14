export function LogoMark({
  className = 'h-12 w-auto object-contain'
}: {
  className?: string;
  monochrome?: boolean;
}) {
  return <img src="/Logo.svg" alt="Ravique" className={className} />;
}

export function Logo({
  className = '',
  href,
  onClick
}: {
  tone?: 'light' | 'dark';
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const resolvedHref =
    href ?? (typeof window !== 'undefined' && window.location.pathname !== '/' ? '/' : '#home');

  return (
    <a
      href={resolvedHref}
      onClick={onClick}
      className={`group flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02] ${className}`}
      aria-label="Ravique home"
    >
      <img src="/Logo.svg" alt="Ravique" className="h-12 w-auto object-contain" />
    </a>
  );
}
