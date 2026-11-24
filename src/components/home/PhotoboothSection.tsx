import { PhotoboothClient } from '@/app/photobooth/PhotoboothClient';

export function PhotoboothSection({ autoStart }: { autoStart?: boolean }) {
  return (
    <section id="photobooth" className="scroll-mt-20 py-10 bg-[#0C0A08]">
      <PhotoboothClient autoStart={autoStart} />
    </section>
  );
}
