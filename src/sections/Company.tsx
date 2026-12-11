import { Container, Panel } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SITE } from '../data/content';

const facts = [
  ['Business name', SITE.name],
  ['Founder', SITE.founder],
  ['Founded', SITE.founded],
  ['Sri Lanka legal entity', SITE.slEntity],
  ['USA legal entity', SITE.usEntity]
];

export function Company() {
  const initials = SITE.founder
    .split(' ')
    .map((w) => w[0])
    .join('');

  return (
    <Panel id="company" label="About the company" className="mt-5 md:mt-6">
      <Container className="py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About the company"
              title="Building Clarity Around AI Infrastructure"
              description="Ravique is an AI infrastructure and API management company. We build tools that help teams keep model APIs, access records and gateway configurations organized and accountable."
            />
            <Reveal delay={0.1}>
              <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div key={k} className="border-t border-white/10 pt-4">
                    <dt className="text-xs text-white/50">{k}</dt>
                    <dd className="mt-1.5 font-medium text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <figure className="glass mx-auto max-w-sm rounded-3xl p-7 text-center">
              <div className="mx-auto h-44 w-44 overflow-hidden rounded-full bg-gradient-to-br from-orange-600 to-amber-500 p-1">
                {SITE.founderPhoto ? (
                  <img
                    src={SITE.founderPhoto}
                    alt={`Portrait of ${SITE.founder}`}
                    width={176}
                    height={176}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover object-[50%_15%]"
                  />
                ) : (
                  <div
                    className="grid h-full w-full place-items-center rounded-full bg-ink font-display text-5xl font-extrabold"
                    aria-hidden="true"
                  >
                    {initials}
                  </div>
                )}
              </div>
              <figcaption className="mt-6">
                <p className="font-display text-xl font-bold">{SITE.founder}</p>
                <p className="mt-1 text-sm text-mist">Founder, Ravique</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </Panel>
  );
}
