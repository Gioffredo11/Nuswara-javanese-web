import { PhotoboothClient } from '@/app/photobooth/PhotoboothClient';
import { SectionDivider } from './SectionDivider';
import { sectionNumber } from '@/lib/sections';

export function PhotoboothSection({ autoStart }: { autoStart?: boolean }) {
  return (
      <section id="photobooth" className="scroll-mt-20 py-10 bg-[#0C0A08]">
        <SectionDivider number={sectionNumber('photobooth')} title="WEB PHOTOBOOTH" />
        <PhotoboothClient autoStart={autoStart} />
      </section>
  );
}
