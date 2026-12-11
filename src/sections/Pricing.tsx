import { Check } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PLANS } from '../data/content';

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" aria-label="Pricing" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="Pricing"
          title="Flexible Plans for Growing AI Infrastructure Teams"
          description="Transparent monthly and annual plans built to scale with your model endpoints, API clients, and governance needs."
        />

        <div className="mt-10 flex justify-center">
          <div role="group" aria-label="Billing period" className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 text-sm font-semibold">
            {[
              ['Monthly', false],
              ['Yearly', true]
            ].map(([label, val]) => (
              <button
                key={String(label)}
                type="button"
                aria-pressed={yearly === val}
                onClick={() => setYearly(val as boolean)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.11em] transition-all ${
                  yearly === val ? 'bg-brand-gradient text-white shadow-glow' : 'text-slate-600 hover:text-navy'
                }`}
              >
                <span>{label as string}</span>
                {val === true && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      yearly ? 'bg-white/20 text-white' : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    -20%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl p-8 ${
                  p.featured
                    ? 'bg-gradient-to-b from-[#2f1407] to-[#120a07] text-white shadow-glow ring-1 ring-orange-400/40'
                    : 'border border-slate-200 bg-white'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white">
                    Includes gateway configuration
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className={`mt-2 text-sm ${p.featured ? 'text-white/70' : 'text-slate-600'}`}>{p.blurb}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold">
                    {yearly ? p.yearlyPrice : p.monthlyPrice}
                  </span>
                  <span className={`text-sm ${p.featured ? 'text-white/60' : 'text-slate-500'}`}>
                    {yearly ? '/ month, billed yearly' : '/ month'}
                  </span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          p.featured
                            ? 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/35'
                            : 'bg-brand-gradient text-white shadow-[0_4px_12px_-3px_rgba(234,88,12,0.5)] ring-2 ring-orange-100'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="#contact" variant={p.featured ? 'primary' : 'dark'} arrow className="w-full">
                    Get Started
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
