import { OracleClient } from '@/app/oracle/OracleClient';
import { SectionDivider } from './SectionDivider';
import { sectionNumber } from '@/lib/sections';

export function OracleSection() {
  return (
      <section id="oracle" className="scroll-mt-20 py-10 bg-[#0C0A08] border-y border-[#C5A059]/20">
        <SectionDivider number={sectionNumber('oracle')} title="JAVANESE ORACLE" />
        <OracleClient />
      </section>
  );
}
