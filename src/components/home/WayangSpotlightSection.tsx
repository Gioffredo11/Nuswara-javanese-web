'use client';

import Image from 'next/image';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useInkRipple } from '@/components/ui/useInkRipple';
import { scrollToSection } from './scroll';

export function WayangSpotlightSection() {
  const onRipple = useInkRipple();

  return (
      <section className="bg-[#14110E] py-16 sm:py-20 border-y border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Atmospheric Wayang Kelir Photo */}
            <ScrollReveal direction="up" distance={40} delay={100} className="lg:col-span-6">
              <div className="relative aspect-[16/9] sm:aspect-[4/3] border border-[#C5A059]/30 overflow-hidden bg-[#0C0A08]">
                <Image
                  src="/images/editorial/wayang-kelir.jpg"
                  alt="Wayang kulit performance behind illuminated white screen"
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 48vw, 590px"
                  className="object-cover filter contrast-[1.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A08] via-transparent to-transparent opacity-60" />
              </div>
            </ScrollReveal>

            {/* Right: Wayang Philosophy Copy */}
            <ScrollReveal direction="up" distance={40} delay={250} className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C5A059] font-bold block">
                [ FILSAFAT // PAKELIRAN ]
              </span>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4EFE6] leading-tight">
                Di balik wayang, <br />
                <span className="italic font-normal text-gold-gradient">ada kebijaksanaan.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A89F91] leading-relaxed font-sans">
                Kelir putih adalah lambang jagad raya yang fana. Blencong minyak kelapa adalah lentera kehidupan yang meniupkan nyawa. Gunungan menandai awal dan akhir setiap putaran takdir.
              </p>

              <p className="text-xs sm:text-sm text-[#A89F91]/80 leading-relaxed font-sans">
                Setiap tokoh wayang (mulai dari ketenangan batin Arjuna, kejujuran lugas Bima, keteguhan hati Gatotkaca, hingga kebijaksanaan jenaka Punokawan) merupakan cermin dari pergulatan jiwa manusia dalam menemukan dharma sejatinya.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {/* Primary Colored Button: Direktori Wayangpedia */}
                <button
                  type="button"
                  onClick={() => scrollToSection('wayangpedia')}
                  className="px-6 py-3.5 bg-[#C5A059] hover:bg-[#D5B36E] text-[#0C0A08] font-mono text-xs uppercase font-bold tracking-wider rounded-xl transition-all shadow-lg flex items-center gap-2 group cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#0C0A08]" />
                  <span>Buka Direktori Wayangpedia</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0C0A08]/80 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Secondary Uncolored Button: Tarik Kartu Manifestasi */}
                <button
                  type="button"
                  onClick={(e) => {
                    onRipple(e);
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-manifestation-modal'));
                    }
                  }}
                  className="px-6 py-3.5 bg-[#14110E] hover:bg-[#1C1610] text-[#C5A059] hover:text-[#F4EFE6] font-mono text-xs uppercase tracking-wider border border-[#C5A059]/40 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                  <span>Tarik Kartu Manifestasi</span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
  );
}
