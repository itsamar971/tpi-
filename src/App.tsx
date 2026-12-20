import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageTransitionProvider } from '@/components/layout/PageTransition';
import { ToastProvider } from '@/components/ui/Toast';
import { useLenis } from '@/lib/motion/useLenis';
import { useRouteEffects } from '@/lib/motion/useRouteEffects';
import Home from '@/pages/Home';

// Inner pages are split out of the main bundle and prefetched once the browser is idle.
const loaders = {
  about: () => import('@/pages/About'),
  services: () => import('@/pages/Services'),
  detail: () => import('@/pages/ServiceDetail'),
  industries: () => import('@/pages/Industries'),
  industry: () => import('@/pages/IndustryDetail'),
  how: () => import('@/pages/HowWeWork'),
  quality: () => import('@/pages/Quality'),
  locations: () => import('@/pages/Locations'),
  sample: () => import('@/pages/SampleReport'),
  legal: () => import('@/pages/Legal'),
  contact: () => import('@/pages/Contact'),
  notFound: () => import('@/pages/NotFound'),
};
const About = lazy(loaders.about);
const Services = lazy(loaders.services);
const ServiceDetail = lazy(loaders.detail);
const Industries = lazy(loaders.industries);
const IndustryDetail = lazy(loaders.industry);
const HowWeWork = lazy(loaders.how);
const Quality = lazy(loaders.quality);
const Locations = lazy(loaders.locations);
const SampleReport = lazy(loaders.sample);
const Privacy = lazy(() => loaders.legal().then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => loaders.legal().then((m) => ({ default: m.Terms })));
const Contact = lazy(loaders.contact);
const NotFound = lazy(loaders.notFound);

function usePrefetchRoutes() {
  useEffect(() => {
    const run = () => Object.values(loaders).forEach((l) => l());
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(run) : window.setTimeout(run, 2000);
    return () => clearTimeout(id);
  }, []);
}

/** Shared layout: header, routed main (keyed per path so GSAP contexts rebuild), footer. */
export default function App() {
  useLenis();
  useRouteEffects();
  usePrefetchRoutes();
  const { pathname } = useLocation();

  return (
    <ToastProvider>
      <PageTransitionProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-none focus:bg-navy-950 focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Suspense fallback={<div className="min-h-[100svh] bg-[#f7f7f5]" />}>
          <Routes key={pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/about/quality" element={<Quality />} />
            <Route path="/about/locations" element={<Locations />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/industries/:slug" element={<IndustryDetail />} />
            <Route path="/how-we-work" element={<HowWeWork />} />
            <Route path="/sample-report" element={<SampleReport />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
      </PageTransitionProvider>
    </ToastProvider>
  );
}
