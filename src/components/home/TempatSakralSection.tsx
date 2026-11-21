import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { sectionNumber } from '@/lib/sections';

export function TempatSakralSection() {
  return (
      <section id="monumen" className="bg-[#0C0A08] py-20 border-b border-[#C5A059]/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="border-b border-[#C5A059]/20 pb-8">
            <ScrollReveal direction="up" distance={30}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C5A059] font-bold block">
                    [ ARSIP // {sectionNumber('monumen')} ] — MONUMEN KEABADIAN &amp; RUANG SAKRAL
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4EFE6] leading-[1.05]">
                    Di sini, <br />
                    <span className="italic font-normal text-gold-gradient">waktu terasa hening.</span>
                  </h2>
                </div>
                <p className="text-sm text-[#A89F91] leading-relaxed font-sans max-w-md">
                  Mahakarya arsitektur batu andesit purba yang berdiri tegak menantang abad, mengabadikan renungan batin serta kosmologi spiritual tertinggi di tanah Jawa.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* PRIMARY HOOK: Candi Borobudur Monumental Panoramic Showcase */}
          <ScrollReveal direction="up" distance={35} delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left: Expansive Architectural Window (7 cols) */}
              <div className="lg:col-span-7">
                <Link
                  href="/tempat-sakral/candi-borobudur"
                  className="group block relative aspect-[16/10] w-full border border-[#C5A059]/30 bg-[#14110E] rounded-2xl overflow-hidden cursor-pointer shadow-2xl"
                  aria-label="Candi Borobudur — baca kisah spiritual lengkap"
                >
                  <Image
                    src="/images/editorial/monumen-borobudur.jpg"
                    alt="Sunrise over Borobudur stupas, Central Java — UNESCO World Heritage"
                    fill
                    sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 55vw, 690px"
                    className="object-cover group-hover:scale-103 transition-transform duration-700"
                    priority={false}
                  />
                </Link>
              </div>

              {/* Right: Deep Editorial Narrative */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="font-royal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4EFE6] leading-tight">
                    Candi Borobudur
                  </h3>
                </div>

                <p className="text-sm text-[#A89F91] leading-relaxed font-sans">
                  Piramida mandala terbesar di bumi yang menuntun peziarah melintasi tiga alam kesadaran batin manusia: dari belenggu hawa nafsu duniawi (<em>Kamadhatu</em>), melampaui wujud dan rupa kebajikan (<em>Rupadhatu</em>), hingga mencapai keheningan sempurna tanpa rupa (<em>Arupadhatu</em>).
                </p>

                {/* Action Buttons: Primary Directory (Colored) & Featured Monument (Uncolored) */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {/* Primary Colored Button: Direktori Tempat Sakral */}
                  <Link
                    href="/tempat-sakral"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C5A059] hover:bg-[#D5B36E] text-[#0C0A08] font-bold text-xs uppercase font-mono tracking-wider rounded-xl transition-all shadow-lg group cursor-pointer"
                  >
                    <span>Buka Direktori Tempat Sakral</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {/* Secondary Uncolored Button: Candi Borobudur */}
                  <Link
                    href="/tempat-sakral/candi-borobudur"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#14110E] hover:bg-[#1C1610] text-[#C5A059] hover:text-[#F4EFE6] border border-[#C5A059]/40 rounded-xl font-medium text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Pelajari Filosofi Borobudur</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Editorial Footnote */}
          <ScrollReveal direction="up" distance={20} delay={150}>
            <div className="pt-6 border-t border-[#C5A059]/20 flex items-center justify-between text-xs font-mono">
              <span className="text-[#8E8271]">
                Dokumentasi monumen keabadian dan ruang sakral Jawa Tengah.
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>
  );
}
