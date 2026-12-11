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
  onClick
}: {
  tone?: 'light' | 'dark';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className={`group flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02] ${className}`}
      aria-label="Ravique home"
    >
      <img src="/Logo.svg" alt="Ravique" className="h-12 w-auto object-contain" />
    </a>
  );
}
