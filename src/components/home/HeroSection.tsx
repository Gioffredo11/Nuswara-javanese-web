'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { GoldenDustMotes } from '@/components/ui/WayangVectors';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useInkRipple } from '@/components/ui/useInkRipple';
import { ParallaxHero } from '@/components/ui/ParallaxHero';
import { scrollToSection } from './scroll';

export function HeroSection() {
  const onRipple = useInkRipple();

  return (
      <section className="relative overflow-hidden min-h-dvh flex flex-col justify-center pt-20 sm:pt-24 pb-12 sm:pb-16">
        {/* Background Landscape Atmosphere */}
        <ParallaxHero className="absolute inset-0 pointer-events-none z-0 overflow-hidden" speed={0.15}>
          <div data-parallax className="absolute inset-0 scale-[1.12] origin-center">
            <Image
              src="/images/editorial/hero-nuswara-reference.jpg"
              alt="Misty landscape of Mount Merapi and Borobudur temples Central Java with noble Wayang silhouette"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[78%_center] md:object-center filter brightness-[0.98] contrast-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A08]/95 via-[#0C0A08]/50 to-transparent pointer-events-none md:via-[#0C0A08]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A08] via-transparent to-[#0C0A08]/50 pointer-events-none" />
          </div>
        </ParallaxHero>

        {/* Ambient Golden Sparks & Floating Dust Motes */}
        <GoldenDustMotes className="absolute inset-0 pointer-events-none z-10 opacity-50 animate-dust-particle-1" />

        {/* Left: Asymmetrical Editorial Typography */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-20 w-full my-auto py-12 lg:py-16">
          <ScrollReveal direction="up" distance={30} delay={100}>
            <div className="max-w-2xl lg:max-w-3xl space-y-6 md:space-y-8 text-left">
              {/* Eyebrow: Horizontal Gold Line + Category */}
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#C5A059]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#C5A059] font-medium">
                  MUSEUM DIGITAL JAWA TENGAH
                </span>
              </div>

              {/* Modern Sans-Serif Hero Title */}
              <h1 className="font-royal text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] font-bold tracking-tight text-[#F4EFE6] leading-none select-none headline-enter">
                NUSWARA
              </h1>

              {/* Subtitle & Literary Lead */}
              <div className="space-y-3.5 max-w-xl">
                <p className="font-editorial text-2xl sm:text-3xl md:text-[2.25rem] text-[#F4EFE6] leading-snug font-semibold tracking-normal max-w-lg">
                  Menelusuri Jejak, Merawat Warisan.
                </p>
                <p className="font-sans text-sm sm:text-base md:text-lg text-[#A89F91] leading-relaxed font-light">
                  Jawa Tengah bukan sekadar tempat. Ia adalah cerita dan warisan yang terus hidup.
                </p>
              </div>

              {/* Primary Antique Gold Metal CTA Button */}
              <div className="pt-2 sm:pt-4 flex items-center">
                <button
                  type="button"
                  onClick={(e) => { onRipple(e); scrollToSection('sejarah'); }}
                  className="relative overflow-hidden px-8 py-4 bg-[#C5A059] hover:bg-[#D5B36E] text-[#0C0A08] font-bold text-xs sm:text-sm font-mono tracking-widest uppercase rounded-xl transition-all duration-300 shadow-xl flex items-center gap-3 cursor-pointer group"
                >
                  <span>Jelajahi Jawa Tengah</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
  );
}
