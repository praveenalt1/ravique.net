import { useState } from 'react';
import { Container, Panel } from '../components/ui/Panel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FEATURES } from '../data/content';

export function Features() {
  const [active, setActive] = useState(0);

  return (
    <Panel id="features" variant="warm" label="Core features" className="mt-5 md:mt-6">
      <Container className="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Core features"
          title="Eight Modules Built Around Structured API Administration"
        />

        <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => {
            const on = active === i;
            const hideSmRight = (i + 1) % 2 === 0 ? 'sm:border-r-0 lg:border-r' : '';
            const hideLgRight = (i + 1) % 4 === 0 ? 'lg:border-r-0' : '';

            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 0.06} className="h-full">
                <div
                  onMouseEnter={() => setActive(i)}
                  onFocusCapture={() => setActive(i)}
                  className={`group relative flex h-full min-h-[300px] flex-col justify-between border-white/10 p-6 transition-all duration-300 sm:border-r ${hideSmRight} ${hideLgRight} ${
                    i >= 4 ? 'lg:border-t' : ''
                  } ${
                    on
                      ? 'rounded-2xl bg-gradient-to-b from-orange-500/[0.15] via-orange-600/[0.06] to-white/[0.03] ring-1 ring-orange-400/35 shadow-[0_20px_50px_-20px_rgba(234,88,12,0.45)]'
                      : 'hover:rounded-2xl hover:bg-orange-500/[0.08]'
                  }`}
                >
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-300 ${
                      on ? 'text-white/90' : 'text-white/55 group-hover:text-white/80'
                    }`}
                  >
                    {f.description}
                  </p>
                  <div className="mt-10">
                    <span
                      className={`grid h-14 w-14 place-items-center rounded-2xl transition-all duration-300 ${
                        on
                          ? 'scale-105 bg-gradient-to-br from-[#c2410c] via-[#ea580c] to-[#fb923c] text-white ring-1 ring-orange-300/50 shadow-[0_12px_30px_-6px_rgba(234,88,12,0.75)]'
                          : 'border border-white/10 bg-white/[0.07] text-orange-300 group-hover:scale-105 group-hover:border-orange-400/40 group-hover:bg-gradient-to-br group-hover:from-[#c2410c] group-hover:via-[#ea580c] group-hover:to-[#fb923c] group-hover:text-white group-hover:shadow-[0_12px_30px_-6px_rgba(234,88,12,0.7)]'
                      }`}
                    >
                      {f.iconSrc ? (
                        <img
                          src={f.iconSrc}
                          alt=""
                          aria-hidden="true"
                          className={`h-7 w-7 object-contain transition duration-300 ${
                            on ? 'brightness-0 invert' : 'group-hover:brightness-0 group-hover:invert'
                          }`}
                        />
                      ) : (
                        <f.icon className="h-7 w-7" />
                      )}
                    </span>
                    <h3
                      className={`mt-5 text-xl font-bold transition-colors duration-300 ${
                        on ? 'text-white' : 'text-white/90 group-hover:text-orange-100'
                      }`}
                    >
                      {f.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Panel>
  );
}
