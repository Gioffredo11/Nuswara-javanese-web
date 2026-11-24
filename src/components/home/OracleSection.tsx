import { OracleClient } from '@/app/oracle/OracleClient';

export function OracleSection() {
  return (
    <section id="oracle" className="scroll-mt-20 py-10 bg-[#0C0A08] border-y border-[#C5A059]/20">
      <OracleClient />
    </section>
  );
}
