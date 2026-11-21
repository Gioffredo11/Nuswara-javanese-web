import { OracleClient } from '@/app/oracle/OracleClient';
import { SectionDivider } from './SectionDivider';

export function OracleSection() {
  return (
      <section id="oracle" className="scroll-mt-20 py-10 bg-[#0C0A08] border-y border-[#C5A059]/20">
        <SectionDivider number="03" title="JAVANESE ORACLE" />
        <OracleClient />
      </section>
  );
}
