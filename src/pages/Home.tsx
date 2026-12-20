import { Hero } from '@/components/home/Hero';
import { CapabilityStrip } from '@/components/home/CapabilityStrip';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { LineInspection } from "@/components/home/LineInspection";
import { IndustriesGrid } from '@/components/home/IndustriesGrid';
import { SampleReportTeaser } from '@/components/home/SampleReportTeaser';
import { Problems } from '@/components/home/Problems';
import { WhereWeWork } from '@/components/home/WhereWeWork';
import { CtaBand } from '@/components/layout/CtaBand';

/**
 * Home is a short guide to the site: what we do, for which industries, and what you get.
 * Company story, process and locations live on their own pages.
 * Rhythm: hero paper → capabilities black → services white → industries paper → sample white → problems paper → map white → CTA black
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <ServicesGrid variant="light" divider="none" />
      <LineInspection variant="light" divider="rule" from="light" />
      <IndustriesGrid variant="steel" divider="rule" />
      <SampleReportTeaser variant="light" divider="rule" />
      <Problems variant="steel" divider="rule" />
      <WhereWeWork variant="light" divider="rule" />
      <CtaBand />
    </>
  );
}
