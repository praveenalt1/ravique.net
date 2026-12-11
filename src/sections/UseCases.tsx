import { Container } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { USE_CASES } from '../data/content';

export function UseCases() {
  return (
    <section id="use-cases" aria-label="Use cases" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          tone="light"
          eyebrow="Use cases"
          title="Supporting Teams Across the AI Infrastructure Ecosystem"
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u, i) => (
            <Reveal as="li" key={u.title} delay={(i % 3) * 0.07} className="h-full">
              <article className="group h-full rounded-2xl border border-stone-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 ring-1 ring-orange-200/70 transition-all duration-300 group-hover:scale-105 group-hover:from-[#c2410c] group-hover:via-[#ea580c] group-hover:to-[#fb923c] group-hover:text-white group-hover:ring-transparent group-hover:shadow-glow">
                  {u.iconSrc ? (
                    <img
                      src={u.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-6 w-6 object-contain transition duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  ) : (
                    <u.icon className="h-6 w-6" />
                  )}
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{u.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{u.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
