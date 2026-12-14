import { GOVERNANCE_PILLARS } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function GovernanceSection() {
  return (
    <Panel variant="dark" label="Governance and accountability" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="GOVERNANCE & ACCOUNTABILITY"
          title="Built-In Traceability Across Every API and Configuration Change"
          description="Structured permissions, controlled metadata visibility, and timestamped audit logs keep administrative teams aligned."
          tone="dark"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {GOVERNANCE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <article className="glass flex h-full items-start gap-4 rounded-2xl p-6">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-orange-400/25 bg-orange-500/15 text-orange-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Panel>
  );
}
