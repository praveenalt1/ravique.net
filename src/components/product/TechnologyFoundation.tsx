import { NVIDIA_TECHNOLOGIES } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function TechnologyFoundation() {
  return (
    <Panel
      variant="light"
      label="Technology foundation"
      className="py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="TECHNOLOGY FOUNDATION"
          title="Aligned with Modern GPU-Accelerated Inference Stacks"
          description="Ravique is designed to organize API records and gateway configurations for teams building across the NVIDIA AI inference ecosystem."
          tone="light"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {NVIDIA_TECHNOLOGIES.map((tech, idx) => (
            <Reveal key={tech.name} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-soft">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      PROPOSED
                    </span>
                    <span className="text-xs font-medium text-slate-500">{tech.role}</span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{tech.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tech.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-600">
          Note: The NVIDIA technologies listed above represent architectural ecosystem positioning
          and proposed integration targets. They are not active or integrated runtime components of
          Ravique&apos;s current web application.
        </p>
      </Container>
    </Panel>
  );
}
