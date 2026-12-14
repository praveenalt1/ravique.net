import { useEffect } from 'react';
import { AmbientBackdrop } from '../components/layout/AmbientBackdrop';
import { BackToTop } from '../components/layout/BackToTop';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { ArchitectureSection } from '../components/product/ArchitectureSection';
import { CoreModules } from '../components/product/CoreModules';
import { GovernanceSection } from '../components/product/GovernanceSection';
import { ProductCta } from '../components/product/ProductCta';
import { ProductHero } from '../components/product/ProductHero';
import { ProductUseCases } from '../components/product/ProductUseCases';
import { RoadmapSection } from '../components/product/RoadmapSection';
import { TechnologyFoundation } from '../components/product/TechnologyFoundation';
import { WorkflowSection } from '../components/product/WorkflowSection';
import { WorkspacePreview } from '../components/product/WorkspacePreview';

export default function ProductPage() {
  useEffect(() => {
    document.title = 'Product | Ravique Nexus X.1 — AI Model API & Gateway Control Plane';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <AmbientBackdrop />
      <Header />
      <main id="main">
        <ProductHero />
        <WorkspacePreview />
        <CoreModules />
        <WorkflowSection />
        <ArchitectureSection />
        <TechnologyFoundation />
        <GovernanceSection />
        <RoadmapSection />
        <ProductUseCases />
        <ProductCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
