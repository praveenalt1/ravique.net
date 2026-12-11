import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { ABOUT_HIGHLIGHTS } from '../data/content';

export function About() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const waveOpacity = useTransform(scrollY, [0, 60], [0, 1]);

  return (
    <section
      id="about"
      aria-label="About Ravique"
      className="relative z-20 bg-[#fdfcfb] pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Rippling Liquid Wave Crest rising over the sticky Hero on scroll */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: waveOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-full h-24 overflow-hidden sm:h-32"
        >
          {/* Back rippling warm-amber water crest */}
          <motion.svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-0 left-0 h-24 w-[200%] sm:h-32"
          >
            <path
              d="M0,72 C180,10 360,134 540,72 C720,10 900,134 1080,72 C1260,10 1350,104 1440,72 L1440,160 L0,160 Z"
              fill="rgba(251, 146, 60, 0.55)"
            />
          </motion.svg>

          {/* Middle soft peach-cream water crest */}
          <motion.svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-0 left-0 h-[88px] w-[200%] sm:h-28"
          >
            <path
              d="M0,84 C180,140 360,24 540,84 C720,144 900,24 1080,84 C1260,140 1350,54 1440,84 L1440,160 L0,160 Z"
              fill="rgba(255, 237, 213, 0.78)"
            />
          </motion.svg>

          {/* Front solid wave matching About background (#fdfcfb) */}
          <motion.svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-[1px] left-0 h-20 w-[200%] sm:h-24"
          >
            <path
              d="M0,78 C180,22 360,132 540,78 C720,22 900,132 1080,78 C1260,22 1350,108 1440,78 L1440,160 L0,160 Z"
              fill="#fdfcfb"
            />
          </motion.svg>
        </motion.div>
      )}
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <Reveal className="mx-auto w-full max-w-lg">
            <img
              src="/6.svg"
              alt="Ravique unified workspace overview"
              className="h-auto w-full rounded-[28px] shadow-soft"
            />
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow text-orange-600">About Ravique</span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.15] text-navy sm:text-4xl lg:text-[2.6rem]">
                Bringing AI Model API Management Into One Unified Workspace
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Modern organizations work with multiple AI models, providers and inference endpoints.
                  Managing API records, access information and gateway configurations across different
                  environments can become complex.
                </p>
                <p>
                  Ravique provides a centralized administration workspace that helps teams organize model
                  APIs, maintain endpoint information, manage API client records and review usage
                  information with greater clarity.
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {['Structured records for models, endpoints and clients', 'Controlled visibility of credential metadata', 'Usage and audit history in one place'].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-navy">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-[0_6px_14px_-4px_rgba(234,88,12,0.55)] ring-2 ring-orange-100">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  )
                )}
              </ul>
              <div className="mt-8">
                <Button href="#platform" variant="dark" arrow>
                  See the platform
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <article className="group h-full rounded-2xl border border-stone-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 ring-1 ring-orange-200/70 transition-all duration-300 group-hover:scale-105 group-hover:from-[#c2410c] group-hover:via-[#ea580c] group-hover:to-[#fb923c] group-hover:text-white group-hover:ring-transparent group-hover:shadow-glow">
                  {h.iconSrc ? (
                    <img
                      src={h.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-6 w-6 object-contain transition duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  ) : (
                    <h.icon className="h-6 w-6" />
                  )}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
