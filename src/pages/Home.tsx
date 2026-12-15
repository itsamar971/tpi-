import { Hero } from '@/components/home/Hero';
import { CapabilityStrip } from '@/components/home/CapabilityStrip';
import { AboutPreview } from '@/components/home/AboutPreview';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { Process } from '@/components/home/Process';
import { IndustriesGrid } from '@/components/home/IndustriesGrid';
import { WhyUs } from '@/components/home/WhyUs';
import { GlobalPresence } from '@/components/home/GlobalPresence';
import { CtaBand } from '@/components/layout/CtaBand';

/**
 * Section rhythm (no two neighbours share a background):
 * hero paper → capabilities black → about white → services paper → process white
 * → industries paper → why white → presence black → CTA black
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <AboutPreview />
      <ServicesGrid variant="steel" divider="rule" />
      <Process variant="light" divider="rule" />
      <IndustriesGrid variant="steel" divider="rule" />
      <WhyUs variant="light" divider="rule" />
      <GlobalPresence variant="dark" divider="angle" from="light" />
      <CtaBand />
    </>
  );
}
