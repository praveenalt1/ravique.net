import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { ArrowUpRight, Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/content';

const HERO_NAV = [
  { label: 'Platform', href: '#platform' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

const CAPABILITY_SLIDES: [string, string][] = [
  ['AI Model', 'Gateways'],
  ['Unified API', 'Governance'],
  ['Inference', 'Orchestration']
];

const HERO_HEADLINE = 'Unified Control for AI Model APIs & Inference Gateways';
const HEADLINE_WORDS = HERO_HEADLINE.split(' ');
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);

  // Cycle the right-card capability label smoothly
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % CAPABILITY_SLIDES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reduce]);

  // Interactive cursor depth parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.6 });

  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const bustX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const bustY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const bustRotate = useTransform(smoothX, [-0.5, 0.5], [-1.2, 1.2]);
  const cardX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const cardY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  // Subtle depth scale-back as the next section slides up over the sticky hero
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 650], [1, 0.965]);
  const heroOpacity = useTransform(scrollY, [0, 650], [1, 0.72]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_OUT_EXPO }
  });

  const scrollToSection = (href: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 84;
      const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      if (window.history.pushState) {
        window.history.pushState(null, '', href);
      }
    }
  };

  const openFullMenu = () => {
    window.dispatchEvent(new CustomEvent('ravique:open-menu'));
  };

  const [lineOne, lineTwo] = CAPABILITY_SLIDES[slideIndex];

  return (
    <div className="pt-3 md:pt-4 md:sticky md:top-0 md:z-0">
      <motion.section
        ref={heroRef}
        id="home"
        aria-label="Introduction"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reduce
            ? {
                background:
                  'radial-gradient(640px 560px at 42% 52%, #fb923c 0%, #ea580c 36%, #b63806 68%, #5e1702 100%)'
              }
            : {
                scale: heroScale,
                opacity: heroOpacity,
                background:
                  'radial-gradient(640px 560px at 42% 52%, #fb923c 0%, #ea580c 36%, #b63806 68%, #5e1702 100%)'
              }
        }
        className="relative mx-3 md:mx-5 overflow-hidden rounded-[26px] md:rounded-[32px] shadow-[0_28px_80px_-20px_rgba(45,14,4,0.35)] md:h-[min(860px,calc(100vh-32px))] md:min-h-[640px] will-change-transform"
      >
        {/* Subtle Organic Curved Shapes + Neural Orbital Signal on Orange Backdrop */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { x: bgX, y: bgY }}
          className="pointer-events-none absolute -inset-4"
        >
          <svg
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            <path
              d="M 180,-80 C 440,-20 560,120 490,260 C 410,410 620,480 420,860 L -60,860 L -60,-80 Z"
              fill="rgba(255,255,255,0.045)"
            />
            <circle cx="385" cy="540" r="245" fill="rgba(255,215,150,0.12)" />
            <path
              d="M 0,140 Q 220,210 210,470 T 520,820 L 0,820 Z"
              fill="rgba(35,8,0,0.12)"
            />
            {/* Subtle Gateway Telemetry Rings behind Centerpiece */}
            <circle
              cx="600"
              cy="430"
              r="210"
              fill="none"
              stroke="rgba(255,235,205,0.16)"
              strokeWidth="1.2"
              strokeDasharray="6 10"
              className={reduce ? '' : 'animate-[spin_38s_linear_infinite] origin-[600px_430px]'}
            />
            <circle
              cx="600"
              cy="430"
              r="275"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              strokeDasharray="2 14"
              className={
                reduce ? '' : 'animate-[spin_56s_linear_infinite_reverse] origin-[600px_430px]'
              }
            />
          </svg>
        </motion.div>

        {/* Breathing Warm Backlit Rim-Glow behind Center Subject */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center pt-6"
        >
          <motion.div
            animate={
              reduce
                ? undefined
                : {
                  scale: [1, 1.07, 1],
                  opacity: [0.85, 1, 0.85]
                }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,204,112,0.54)_0%,rgba(249,115,22,0.16)_52%,transparent_75%)] blur-2xl"
          />
        </div>

        {/* ================================================================ */}
        {/* DESKTOP / TABLET FLOATING WHITE CARD (RIGHT HALF)               */}
        {/* ================================================================ */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 36, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
          style={reduce ? undefined : { x: cardX, y: cardY }}
          className="hidden md:flex md:flex-col md:justify-between md:absolute md:top-3.5 md:right-3.5 md:bottom-3.5 md:w-[50%] lg:top-4 lg:right-4 lg:bottom-4 lg:w-[49.5%] rounded-[22px] lg:rounded-[26px] bg-white p-6 lg:p-8 z-10 shadow-[0_24px_70px_rgba(45,12,2,0.22)]"
        >
          {/* Top Bar inside White Card: Navigation Links */}
          <nav
            aria-label="Hero primary navigation"
            className="flex items-center justify-end gap-5 lg:gap-8"
          >
            {HERO_NAV.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 + idx * 0.05, ease: EASE_OUT_EXPO }}
                onClick={(e) => scrollToSection(item.href, e)}
                className="relative py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-700 transition-colors hover:text-orange-600 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-orange-500 after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Middle-Right Availability / Rotating Gateway Focus Block */}
          <motion.div
            {...rise(0.24)}
            className="my-auto self-end w-[210px] lg:w-[250px] pr-2 lg:pr-4"
          >
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              <span>ENTERPRISE READY</span>
              <span className="relative flex h-2 w-2">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
            </div>

            <div className="relative mt-2 h-[66px] lg:h-[78px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={slideIndex}
                  initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduce ? undefined : { opacity: 0, y: -16, filter: 'blur(4px)' }}
                  transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                  className="font-display text-[1.45rem] lg:text-[1.75rem] font-bold tracking-tight text-navy leading-[1.12]"
                >
                  {lineOne}
                  <br />
                  {lineTwo}
                </motion.h2>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Bottom-Right Testimonial / Endorsement Card */}
          <motion.div
            {...rise(0.36)}
            whileHover={reduce ? undefined : { y: -3 }}
            transition={{ duration: 0.25 }}
            className="self-end w-[235px] lg:w-[265px] rounded-2xl border border-slate-100 bg-[#f7f8fa] p-4 lg:p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
          >
            <span
              aria-hidden="true"
              className="block font-display text-2xl font-black leading-none text-orange-500 select-none"
            >
              &ldquo;
            </span>
            <p className="mt-1.5 text-[11.5px] lg:text-xs leading-[1.55] text-slate-600">
              Ravique unified every model endpoint, client scope, and gateway policy into one clear
              workspace.
            </p>
            <div className="mt-4 flex items-end justify-between gap-2">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-navy">
                  {SITE.founder}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Founder, {SITE.name}
                </p>
              </div>
              {SITE.founderPhoto ? (
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-sm">
                  <img
                    src={SITE.founderPhoto}
                    alt={SITE.founder}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-amber-800 font-display text-xs font-extrabold text-white ring-2 ring-white shadow-sm"
                  aria-hidden="true"
                >
                  {SITE.founder
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* ================================================================ */}
        {/* CENTERPIECE OVERLAPPING AI VISUAL (CENTERED ACROSS SPLIT)        */}
        {/* ================================================================ */}
        <div className="pointer-events-none select-none hidden md:flex md:justify-center md:absolute md:inset-x-0 md:bottom-0 md:h-[78%] lg:h-[86%] xl:h-[89%] z-20">
          <div className="h-full">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 44, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.14, ease: EASE_OUT_EXPO }}
              style={reduce ? undefined : { x: bustX, y: bustY, rotateZ: bustRotate }}
              className="h-full"
            >
              <motion.img
                src="/Hero Section Image.svg"
                alt="Futuristic AI neural inference gateway core bust with amber optical visor"
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_16px_28px_rgba(67,20,7,0.14)]"
              />
            </motion.div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* LEFT COLUMN CONTENT (LOGO, GIANT HEADLINE, CTA)                  */}
        {/* ================================================================ */}
        <div className="relative z-30 flex flex-col justify-between p-6 sm:p-9 md:h-full md:max-w-[46%] lg:p-11 lg:max-w-[44%]">
          {/* Top-Left Brand Logo + Mobile Menu Trigger */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex items-center justify-between"
          >
            <a
              href="#home"
              onClick={(e) => scrollToSection('#home', e)}
              className="group inline-flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]"
              aria-label="Ravique home"
            >
              <img src="/Logo.svg" alt="Ravique" className="h-12 w-auto sm:h-14 object-contain" />
            </a>

            <button
              type="button"
              onClick={openFullMenu}
              aria-label="Open navigation menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Center Hero Copy & CTA */}
          <div className="my-10 md:my-auto">
            {/* Masked Per-Word Kinetic Reveal */}
            <h1
              aria-label={HERO_HEADLINE}
              className="flex flex-wrap gap-x-[0.26em] gap-y-1 font-display font-extrabold text-white tracking-[-0.025em] leading-[1.06] text-[2rem] sm:text-[2.5rem] md:text-[2.05rem] lg:text-[2.5rem] xl:text-[3rem] drop-shadow-[0_6px_28px_rgba(67,20,7,0.18)]"
            >
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5">
                  <motion.span
                    aria-hidden="true"
                    initial={reduce ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.06 + idx * 0.04,
                      ease: EASE_OUT_EXPO
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              {...rise(0.28)}
              className="mt-4 sm:mt-5 max-w-md text-[14px] sm:text-[15px] font-medium leading-[1.55] text-white/95"
            >
              Manage AI model endpoints, organize API access, configure gateway settings and monitor
              usage information through one centralized platform.
            </motion.p>

            <motion.div {...rise(0.36)} className="mt-6 sm:mt-7">
              <motion.a
                href="#platform"
                onClick={(e) => scrollToSection('#platform', e)}
                whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-navy shadow-[0_14px_34px_rgba(67,20,7,0.24)] transition-colors duration-200 hover:bg-orange-50"
              >
                {/* Hover Light Sheen */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-orange-200/45 to-transparent transition-all duration-700 group-hover:left-[140%]"
                />
                <span className="relative">Ravique Nexus X.1</span>
                <ArrowUpRight className="relative h-3.5 w-3.5 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>
          </div>

          <div className="hidden md:block" aria-hidden="true" />
        </div>

        {/* ================================================================ */}
        {/* MOBILE PORTRAIT + WHITE CARD FALLBACK (< md)                     */}
        {/* ================================================================ */}
        <div className="md:hidden">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="flex justify-center px-6 -mt-2"
          >
            <img
              src="/Hero Section Image.svg"
              alt="Futuristic AI neural inference gateway core bust with amber optical visor"
              className="h-[300px] w-auto object-contain object-bottom drop-shadow-[0_12px_20px_rgba(67,20,7,0.14)]"
            />
          </motion.div>

          <motion.div
            {...rise(0.24)}
            className="mx-3 mb-3 rounded-[20px] bg-white p-5 shadow-[0_20px_50px_rgba(45,12,2,0.2)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  <span>ENTERPRISE READY</span>
                  <span className="relative flex h-2 w-2">
                    {!reduce && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
                  </span>
                </div>
                <div className="relative mt-1.5 h-[36px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={slideIndex}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                      className="font-display text-2xl font-bold tracking-tight text-navy leading-tight"
                    >
                      {lineOne} {lineTwo}
                    </motion.h2>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-100 bg-[#f7f8fa] p-4">
              <span
                aria-hidden="true"
                className="block font-display text-2xl font-black leading-none text-orange-500"
              >
                &ldquo;
              </span>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Ravique unified every model endpoint, client scope, and gateway policy into one clear
                workspace.
              </p>
              <div className="mt-3.5 flex items-end justify-between gap-2">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-navy">
                    {SITE.founder}
                  </p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Founder, {SITE.name}
                  </p>
                </div>
                {SITE.founderPhoto ? (
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
                    <img
                      src={SITE.founderPhoto}
                      alt={SITE.founder}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-amber-800 font-display text-xs font-extrabold text-white ring-2 ring-white"
                    aria-hidden="true"
                  >
                    {SITE.founder
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

      </motion.section>
    </div>
  );
}
