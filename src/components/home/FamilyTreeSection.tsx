import { FamilyTreeClient } from '@/app/family-tree/FamilyTreeClient';

export function FamilyTreeSection() {
  return (
    <section id="family-tree" className="scroll-mt-20 py-10 bg-[#14110E] border-y border-[#C5A059]/20">
      <FamilyTreeClient />
    </section>
  );
}
