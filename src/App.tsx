import { AmbientBackdrop } from './components/layout/AmbientBackdrop';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';
import { CookieBanner } from './components/layout/CookieBanner';
import { Header } from './components/layout/Header';
import { About } from './sections/About';
import { Benefits } from './sections/Benefits';
import { Company } from './sections/Company';
import { Contact } from './sections/Contact';
import { Faq } from './sections/Faq';
import { Features } from './sections/Features';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Platform } from './sections/Platform';
import { Pricing } from './sections/Pricing';
import { Testimonials } from './sections/Testimonials';
import { UseCases } from './sections/UseCases';

export default function App() {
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
        <div className="relative">
          <Hero />
          <About />
        </div>
        <Platform />
        <Features />
        <HowItWorks />
        <UseCases />
        <Benefits />
        <Pricing />
        <Company />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CookieBanner />
    </>
  );
}
