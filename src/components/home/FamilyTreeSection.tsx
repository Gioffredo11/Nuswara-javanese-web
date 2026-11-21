import { FamilyTreeClient } from '@/app/family-tree/FamilyTreeClient';
import { SectionDivider } from './SectionDivider';
import { sectionNumber } from '@/lib/sections';

export function FamilyTreeSection() {
  return (
      <section id="family-tree" className="scroll-mt-20 py-10 bg-[#14110E] border-y border-[#C5A059]/20">
        <SectionDivider number={sectionNumber('family-tree')} title="SILSILAH PURWA" />
        <FamilyTreeClient />
      </section>
  );
}
