import { TARGET_USE_CASES } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ProductUseCases() {
  return (
    <Panel variant="light" label="Target ecosystem use cases" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="WHO RAVIQUE SERVES"
          title="Supporting Teams Across the AI Infrastructure Lifecycle"
          description="Designed for platform, MLOps, security, and operations teams that need structured visibility over model APIs and gateway records."
          tone="light"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TARGET_USE_CASES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-soft">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Panel>
  );
}
