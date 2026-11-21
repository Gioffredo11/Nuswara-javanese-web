import { TokohIdentitySection } from '@/components/ui/TokohIdentitySection';

export function TokohSection() {
  return (
      <section id="tokoh" className="bg-[#0C0A08] py-20 border-b border-[#C5A059]/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TokohIdentitySection />
        </div>
      </section>
  );
}
