import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../components/ui/Panel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FAQS } from '../data/content';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently asked questions" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="FAQ"
          title="Questions Teams Ask About Ravique"
        />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-stone-200/80 rounded-2xl border border-stone-200/80 bg-white shadow-sm">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-navy transition hover:bg-orange-50/40"
                  >
                    {f.q}
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${
                        isOpen
                          ? 'rotate-45 bg-brand-gradient text-white shadow-glow'
                          : 'bg-orange-50 text-orange-600 group-hover:bg-orange-100'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600 sm:text-base">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
