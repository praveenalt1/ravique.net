import { ArrowDown, Info } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ArchitectureSection() {
  return (
    <Panel
      id="architecture"
      variant="warm"
      label="System architecture"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="SYSTEM ARCHITECTURE"
          title="Layered Control-Plane Architecture"
          description="Ravique separates presentation, administrative business logic, and relational data governance to deliver reliable API catalog and configuration management."
          tone="dark"
        />

        <div className="mx-auto mt-14 max-w-4xl space-y-3">
          {ARCHITECTURE_LAYERS.map((item, idx) => (
            <Reveal key={item.layer} delay={idx * 0.06}>
              <div>
                <div className="glass rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-300">
                        {item.layer}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white/75">
                      {item.stack}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.entities.map((entity) => (
                      <span
                        key={entity}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/85"
                      >
                        {entity}
                      </span>
                    ))}
                  </div>
                </div>

                {idx < ARCHITECTURE_LAYERS.length - 1 && (
                  <div className="flex justify-center py-2" aria-hidden="true">
                    <div className="grid h-7 w-7 place-items-center rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Architecture Boundary Callout */}
        <Reveal delay={0.2}>
          <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3.5 rounded-2xl border border-orange-400/30 bg-orange-500/10 p-5 text-sm leading-relaxed text-orange-100">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-white">Architecture Boundary</p>
              <p className="mt-1 text-orange-100/90">
                Ravique operates as an{' '}
                <strong className="font-semibold text-white">
                  administrative control plane and metadata registry
                </strong>
                ; live inference proxy execution, real-time rate enforcement, and secret vault
                storage remain outside the current application runtime boundary.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </Panel>
  );
}
