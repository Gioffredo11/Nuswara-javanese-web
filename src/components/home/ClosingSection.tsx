'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { GununganSvg } from '@/components/ui/WayangVectors';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { scrollToSection } from './scroll';

export function ClosingSection() {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareWebsite = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
      <section className="bg-[#F3EFE6] text-[#1C1814] py-20 text-center border-t border-[#1C1814]/15">
        <ScrollReveal direction="up" distance={30}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="w-12 h-16 mx-auto opacity-75">
              <GununganSvg className="w-full h-full text-[#8C6D32]" />
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#1C1814] leading-tight max-w-2xl mx-auto">
              Budaya tetap hidup, <br />
              <span className="italic font-normal text-[#8C6D32]">ketika kita ikut merawatnya.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#574F44] max-w-xl mx-auto leading-relaxed">
              Nuswara hadir agar tradisi adiluhung Jawa Tengah tidak berhenti sebagai kenangan masa lalu, melainkan berakar dan terus bertunas dalam denyut kehidupan generasi modern.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={handleShareWebsite}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#1C1814] hover:bg-[#8C6D32] text-[#F3EFE6] font-bold text-xs uppercase font-mono tracking-wider transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-[#C5A059]" />
                    <span>Tautan Disalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#C5A059]" />
                    <span>Bagikan Situs Ini</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('oracle')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#EAE3D5] hover:bg-[#DDD5C5] text-[#1C1814] font-bold text-xs uppercase font-mono tracking-wider border border-[#1C1814]/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="text-[#8C6D32]">❖</span>
                <span>Coba Javanese Oracle</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
  );
}
