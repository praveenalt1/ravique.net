import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  Layers,
  SlidersHorizontal,
  Briefcase,
  Tag,
  Info,
  Building2,
  Mail,
  MessageSquareQuote,
  ChevronRight
} from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import { NAV } from '../../data/content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

const ALL_SECTION_IDS = [
  'home',
  'about',
  'platform',
  'features',
  'how-it-works',
  'use-cases',
  'benefits',
  'pricing',
  'company',
  'testimonials',
  'faq',
  'contact'
];

const MOBILE_NAV_ITEMS = [
  { label: 'Home', href: '#home', icon: Home, desc: 'Overview & introduction' },
  { label: 'About', href: '#about', icon: Info, desc: 'Model registry workspace' },
  { label: 'Platform', href: '#platform', icon: Layers, desc: 'Core gateway modules' },
  { label: 'Features', href: '#features', icon: SlidersHorizontal, desc: 'Routing & rate limiting' },
  { label: 'Use Cases', href: '#use-cases', icon: Briefcase, desc: 'Enterprise deployment' },
  { label: 'Pricing', href: '#pricing', icon: Tag, desc: 'Tiers & transparent plans' },
  { label: 'Company', href: '#company', icon: Building2, desc: 'Leadership & entities' },
  { label: 'Testimonials', href: '#testimonials', icon: MessageSquareQuote, desc: 'Client success stories' },
  { label: 'Contact', href: '#contact', icon: Mail, desc: 'Inquiries & demo booking' }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useActiveSection(ALL_SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOpenMenu = () => setOpen(true);
    window.addEventListener('ravique:open-menu', onOpenMenu);
    return () => window.removeEventListener('ravique:open-menu', onOpenMenu);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = useCallback(
    (href: string, e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
      }
      setOpen(false);

      const id = href.replace(/^#/, '');
      setActive(id);

      const target = document.getElementById(id);
      if (target) {
        const headerOffset = 84;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        if (window.history.pushState) {
          window.history.pushState(null, '', href);
        }
      } else if (window.location.pathname !== '/') {
        window.location.assign(href === '#home' ? '/' : `/${href}`);
      } else if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.history.pushState) {
          window.history.pushState(null, '', '#home');
        }
      }
    },
    [setActive]
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-6">
      {/* Floating Centered Capsule Navigation (appears on scroll) */}
      <div
        className={`flex w-full max-w-[460px] items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0E0A08]/85 px-3 py-2 text-white shadow-[0_20px_50px_-12px_rgba(14,10,8,0.75),0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-2xl transition-all duration-300 ease-out sm:px-4 lg:w-auto lg:max-w-none lg:gap-3 ${
          scrolled
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-6 scale-95 opacity-0'
        }`}
      >
        {/* Brand Logo */}
        <Logo
          onClick={(e) => handleNavClick('#home', e)}
          className="shrink-0 pl-1 [&>img]:h-9 [&>img]:w-auto sm:[&>img]:h-10"
        />

        <span className="hidden h-4 w-px shrink-0 bg-white/15 lg:block" aria-hidden="true" />

        {/* Primary Desktop Capsule Links */}
        <nav aria-label="Primary" className="hidden items-center lg:flex">
          <div className="flex items-center gap-0.5 rounded-full bg-white/[0.04] p-1">
            {NAV.map((item) => {
              const targetId = item.href.slice(1);
              const isActive = active === targetId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 xl:px-3 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/70 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-full border border-white/20 bg-white/15 shadow-[0_0_12px_rgba(255,255,255,0.12)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right CTA Action & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            href="/product"
            onClick={(e) => {
              if (window.location.pathname.replace(/\/+$/, '') === '/product') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            arrow
            className="whitespace-nowrap !px-3.5 !py-1.5 text-xs font-semibold sm:!px-4 sm:!py-2 shadow-glow"
          >
            Ravique Nexus X.1
          </Button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-white transition-all hover:border-white/30 hover:bg-white/15 lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Navigation Drawer Overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="pointer-events-auto fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Navigation Drawer */}
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-label="Site Navigation"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto fixed inset-x-3 top-[74px] z-50 max-h-[calc(100vh-92px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#0E0A08]/95 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:inset-x-auto sm:w-[540px]"
            >
              <div className="mb-3 flex items-center justify-between border-b border-white/10 px-1 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-mist">
                  Navigation
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
                    Gateway Active
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <ul className="grid gap-1.5 sm:grid-cols-2">
                {MOBILE_NAV_ITEMS.map((item) => {
                  const targetId = item.href.slice(1);
                  const isActive = active === targetId;
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(item.href, e)}
                        className={`flex items-center justify-between rounded-2xl p-2.5 transition-all ${
                          isActive
                            ? 'border border-orange-500/40 bg-gradient-to-r from-orange-600/25 to-amber-500/15 text-white shadow-sm'
                            : 'border border-transparent text-white/80 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`grid h-9 w-9 place-items-center rounded-xl border ${
                              isActive
                                ? 'border-orange-500/50 bg-orange-600/30 text-white'
                                : 'border-white/10 bg-white/[0.04] text-white/70'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-medium leading-none">{item.label}</div>
                            <div className="mt-1 text-[11px] text-mist">{item.desc}</div>
                          </div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${
                            isActive ? 'text-orange-400' : 'text-white/30'
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row">
                <Button
                  href="#contact"
                  variant="ghost"
                  onClick={(e) => handleNavClick('#contact', e)}
                  className="w-full justify-center !py-2.5 text-sm"
                >
                  Sign In
                </Button>
                <Button
                  href="/product"
                  onClick={(e) => {
                    if (window.location.pathname.replace(/\/+$/, '') === '/product') {
                      e.preventDefault();
                      setOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  arrow
                  className="w-full justify-center !py-2.5 text-sm shadow-glow"
                >
                  Ravique Nexus X.1
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
