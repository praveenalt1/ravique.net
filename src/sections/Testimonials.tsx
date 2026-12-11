import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { TESTIMONIALS } from '../data/content';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const total = TESTIMONIALS.length;

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const current = TESTIMONIALS[index];
  const prevItem = TESTIMONIALS[prevIndex];
  const nextItem = TESTIMONIALS[nextIndex];

  const goPrev = () => setIndex(prevIndex);
  const goNext = () => setIndex(nextIndex);

  return (
    <section id="testimonials" aria-label="Client testimonials" className="py-20 lg:py-28">
      <Container>
        {/* Top Asymmetric Split Heading Row */}
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow text-orange-600">Client testimonials</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[2.85rem]">
              Client Success
              <br />
              Stories
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base md:text-right">
            From AI startups to enterprise platform teams, engineering leaders share how Ravique
            brought clarity and governance to their model APIs.
          </p>
        </Reveal>

        {/* 4-Column Asymmetric Interactive Showcase (matches reference layout) */}
        <Reveal delay={0.1} className="mt-14">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch">
            {/* Column 1 (Left): Top-right Prev Button + Bottom-aligned Smaller Portrait */}
            <div className="hidden md:flex md:col-span-2 lg:col-span-3 md:flex-col md:justify-between">
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600 active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={goPrev}
                aria-label={`View story from ${prevItem.name}`}
                className="group relative mt-6 h-[185px] w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-soft lg:h-[205px]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={prevItem.avatar}
                    src={prevItem.avatar}
                    alt={prevItem.name}
                    initial={reduce ? false : { opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </button>
            </div>

            {/* Column 2 (Center-Left): Tall Active Portrait */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-soft sm:h-[340px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.avatar}
                    src={current.avatar}
                    alt={current.name}
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Column 3 (Center-Right): Tall Rounded Quote Card */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-slate-200/70 bg-[#f8f6f4] p-6 sm:h-[340px] sm:p-7">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl font-black leading-none text-orange-500/25 select-none"
                  >
                    &ldquo;
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.name}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4"
                  >
                    <p className="text-sm font-medium leading-[1.6] text-slate-700 sm:text-[15px]">
                      {current.quote}
                    </p>
                    <div className="mt-5 border-t border-slate-200/80 pt-3.5">
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-navy">
                        {current.name}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-orange-600">
                        {current.role}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Column 4 (Right): Top-aligned Medium Portrait + Bottom-left Next Button */}
            <div className="hidden md:flex md:col-span-2 lg:col-span-3 md:flex-col md:justify-between">
              <button
                type="button"
                onClick={goNext}
                aria-label={`View story from ${nextItem.name}`}
                className="group relative h-[215px] w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-soft lg:h-[235px]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={nextItem.avatar}
                    src={nextItem.avatar}
                    alt={nextItem.name}
                    initial={reduce ? false : { opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </button>

              <div className="mt-6 flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600 active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>

                {/* Subtle Slide Indicator */}
                <div className="hidden items-center gap-1.5 lg:flex" aria-hidden="true">
                  {TESTIMONIALS.map((t, i) => (
                    <span
                      key={t.name}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index ? 'w-5 bg-orange-500' : 'w-1.5 bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Controls (< md) */}
          <div className="mt-6 flex items-center justify-between md:hidden">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition hover:border-orange-500 hover:text-orange-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition hover:border-orange-500 hover:text-orange-600"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`View testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-orange-500' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
