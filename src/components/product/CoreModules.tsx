import { CORE_MODULES } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function CoreModules() {
  return (
    <Panel variant="dark" label="Core product modules" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="CORE CAPABILITIES"
          title="Eight Modules Built for Structured AI API Governance"
          description="Every module in Ravique focuses on clear administrative ownership, metadata integrity, and traceable configuration history."
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <Reveal key={mod.title} delay={idx * 0.04}>
                <article className="glass flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-orange-400/35 hover:bg-white/[0.07]">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-orange-400/25 bg-orange-500/15 text-orange-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white">{mod.title}</h3>
                  </div>

                  <dl className="mt-5 space-y-3 text-xs leading-relaxed">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-orange-300">
                        Manages
                      </dt>
                      <dd className="mt-0.5 text-mist">{mod.manages}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-orange-300">
                        Key Operations
                      </dt>
                      <dd className="mt-0.5 text-mist">{mod.operations}</dd>
                    </div>
                    <div className="border-t border-white/10 pt-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                        Operational Value
                      </dt>
                      <dd className="mt-0.5 text-white/90">{mod.value}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Panel>
  );
}
