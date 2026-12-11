import { Container, Panel } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DashboardMock } from '../components/visuals/DashboardMock';
import { PLATFORM_MODULES } from '../data/content';

export function Platform() {
  return (
    <Panel id="platform" label="Platform overview">
      <Container className="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Platform overview"
          title="Everything You Need to Organize Your AI API Infrastructure"
          description="One workspace for the records around your model APIs: what is published, who can reach it, how it is configured and how it is being used."
        />

        <Reveal className="mt-14" y={28}>
          <DashboardMock />
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {PLATFORM_MODULES.map((m, i) => (
            <Reveal as="li" key={m.label} delay={i * 0.04}>
              <div className="glass flex h-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-white/90 transition hover:border-white/25 hover:bg-white/[0.08]">
                <m.icon className="h-5 w-5 shrink-0 text-orange-400" />
                {m.label}
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Panel>
  );
}
