import { ROADMAP_MILESTONES } from '../../data/productContent';
import { Container } from '../ui/Panel';
import { Reveal } from '../ui/Reveal';

export function RoadmapSection() {
  return (
    <section
      aria-label="Advanced Technology Roadmap"
      className="mx-3 mt-6 rounded-[28px] bg-[#0B1120] py-20 text-white md:mx-5 md:rounded-[32px] sm:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
            ROADMAP
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
            Advanced Technology Roadmap &mdash; Q3&ndash;Q4 Plan
          </h2>
          <p className="mt-4 text-base font-medium text-slate-300 sm:text-lg">
            Planned Milestones &amp; Development Stages
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROADMAP_MILESTONES.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 p-6 transition-colors hover:border-slate-500/80">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-600/80 bg-slate-800/90 font-mono text-xs font-bold text-slate-200">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                      PLANNED
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
