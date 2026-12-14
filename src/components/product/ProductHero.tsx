import { ArrowDownRight } from 'lucide-react';
import { HERO_DOMAINS } from '../../data/productContent';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { Container, Panel } from '../ui/Panel';

export function ProductHero() {
  return (
    <div className="pt-3 md:pt-4">
      <Panel variant="dark" label="Product overview" className="pb-16 pt-6 sm:pb-20 sm:pt-8">
        <Container>
          {/* Top navigation bar inside hero matching homepage entry pattern */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <Logo className="[&>img]:h-10 [&>img]:w-auto sm:[&>img]:h-11" />
            <nav aria-label="Product top navigation" className="flex items-center gap-4 sm:gap-6">
              <a
                href="/"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75 transition hover:text-orange-300"
              >
                Home
              </a>
              <a
                href="#architecture"
                className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-white/75 transition hover:text-orange-300 sm:inline-block"
              >
                Architecture
              </a>
              <a
                href="/#contact"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-300 transition hover:text-orange-200"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-orange-300">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" aria-hidden="true" />
                RAVIQUE NEXUS X.1 &bull; AI API &amp; GATEWAY CONTROL PLANE
              </span>

              <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                Structured Control for AI Model APIs &amp; Inference Gateways
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
                Centralize model API catalogs, endpoint documentation, API client credential
                metadata, gateway configuration versions, and recorded usage reporting in one
                unified administration workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  href="https://central.ravique.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  arrow
                >
                  Explore the Workspace
                </Button>
                <a
                  href="#architecture"
                  className="btn-ghost group"
                >
                  <span>View System Architecture</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Hero Visual: Illustrative Platform View */}
            <div className="glass rounded-3xl p-5 shadow-soft sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-300">
                    Control Plane Overview
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    Ravique Nexus X.1 Administration
                  </p>
                </div>
                <span className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-[11px] font-semibold text-orange-200">
                  Illustrative Platform View
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {HERO_DOMAINS.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <div
                      key={domain.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-orange-400/35 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="grid h-9 w-9 place-items-center rounded-xl border border-orange-400/25 bg-orange-500/15 text-orange-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white/60">
                          {domain.count}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-sm font-bold text-white">
                        {domain.title}
                      </h2>
                      <p className="mt-1 text-xs text-mist">{domain.meta}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </Panel>
    </div>
  );
}
