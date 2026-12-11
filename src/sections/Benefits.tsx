import { Check } from 'lucide-react';
import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { BENEFITS } from '../data/content';

function Visual({ kind }: { kind: string }) {
  if (kind === 'catalog') {
    return (
      <img
        src="/Catalog by provider (e.svg"
        alt="Catalog by provider"
        className="h-auto w-full rounded-[28px] shadow-soft"
      />
    );
  }
  if (kind === 'access') {
    return (
      <img
        src="/Credential records.svg"
        alt="Credential records"
        className="h-auto w-full rounded-[28px] shadow-soft"
      />
    );
  }
  if (kind === 'gateway') {
    return (
      <img
        src="/Configuration and usag.svg"
        alt="Configuration and usage"
        className="h-auto w-full rounded-[28px] shadow-soft"
      />
    );
  }
  return (
    <img
      src="/Audit log (example).svg"
      alt="Audit log"
      className="h-auto w-full rounded-[28px] shadow-soft"
    />
  );
}

export function Benefits() {
  return (
    <section id="benefits" aria-label="Business benefits" className="py-12 lg:py-20">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="Business benefits"
          title="Greater Visibility. Better Organization. Centralized Control."
        />
        <div className="mt-16 space-y-16 lg:space-y-24">
          {BENEFITS.map((b, i) => (
            <div
              key={b.visual}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                i % 2 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <Reveal>
                <ul className="space-y-7">
                  {b.points.map((p) => (
                    <li key={p.title} className="flex gap-4">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-[0_6px_14px_-4px_rgba(234,88,12,0.55)] ring-2 ring-orange-100">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-navy">{p.title}</h3>
                        <p className="mt-2 text-base leading-relaxed text-slate-600">{p.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <Visual kind={b.visual} />
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
