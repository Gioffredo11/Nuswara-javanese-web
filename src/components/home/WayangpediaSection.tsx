import { WayangpediaClient } from '@/app/wayangpedia/WayangpediaClient';
import { SectionDivider } from './SectionDivider';

export function WayangpediaSection() {
  return (
    <>
      <div id="budaya" className="scroll-mt-24" />
      <section id="wayangpedia" className="scroll-mt-20 py-10 bg-[#0C0A08]">
        <SectionDivider number="01" title="WAYANGPEDIA" />
        <WayangpediaClient />
      </section>
    </>
  );
}
