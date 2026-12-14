import { Button } from '../ui/Button';
import { Container, Panel } from '../ui/Panel';

export function ProductCta() {
  return (
    <Panel variant="warm" label="Get started" className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.15] text-white sm:text-4xl">
            Bring Structure and Accountability to Your AI Model APIs
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Explore the Ravique administration workspace or connect with our team to discuss your
            AI API and gateway governance requirements.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              href="https://central.ravique.net/"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              arrow
            >
              Explore the Workspace
            </Button>
            <Button href="/#contact" variant="ghost">
              Contact Our Team
            </Button>
          </div>
        </div>
      </Container>
    </Panel>
  );
}
