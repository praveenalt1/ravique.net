import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { STEPS } from '../data/content';
import { gsap } from '../lib/gsap';

export function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (reduce || !listRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.step-fill-h',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: listRef.current, start: 'top 70%', end: 'bottom 60%', scrub: true }
        }
      );
      gsap.fromTo(
        '.step-fill-v',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: listRef.current, start: 'top 70%', end: 'bottom 60%', scrub: true }
        }
      );
    }, listRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="how-it-works" aria-label="How Ravique works" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="How Ravique works"
          title="A Structured Approach to AI API Administration"
        />

        <ol ref={listRef} className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* desktop connector */}
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-orange-100 lg:block">
            <div className="step-fill-h h-full origin-left bg-brand-gradient" />
          </div>
          {/* mobile connector */}
          <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-orange-100 lg:hidden">
            <div className="step-fill-v h-full origin-top bg-brand-gradient" />
          </div>

          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.07} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-gradient font-display text-base font-bold text-white shadow-glow ring-4 ring-white">
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
