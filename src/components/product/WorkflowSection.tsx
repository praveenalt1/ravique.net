import { WORKFLOW_STAGES } from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function WorkflowSection() {
  return (
    <Panel variant="light" label="Operational workflow" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="OPERATIONAL WORKFLOW"
          title="A Structured Five-Stage Lifecycle for AI API Administration"
          description="Connect model catalogs, endpoints, client credentials, gateway configurations, and usage reporting in one sequential administrative flow."
          tone="light"
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW_STAGES.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 0.05}>
              <li className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-soft">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 font-mono text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{stage.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Panel>
  );
}
