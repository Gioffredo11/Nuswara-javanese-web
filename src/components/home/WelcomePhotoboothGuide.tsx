'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

// Resets on every browser reload, while avoiding re-popping on client-side SPA navigation
let hasShownOnThisPageLoad = false;

interface WelcomePhotoboothGuideProps {
  skipAutoOpen?: boolean;
}

const EXHIBITION_GUIDE_ITEMS = [
  {
    number: '01',
    title: 'Sejarah & Tokoh',
    description: 'Tiga era peradaban Jawa Tengah beserta arsip tokoh dan pahlawan nasional.',
  },
  {
    number: '02',
    title: 'Wayangpedia & Silsilah',
    description: 'Katalog tokoh pewayangan, hubungan keluarga, serta kearifan Weton Oracle.',
  },
  {
    number: '03',
    title: 'Kuliner & Tempat Sakral',
    description: 'Khazanah cita rasa tradisi dan situs candi bersejarah.',
  },
  {
    number: '04',
    title: 'Penutup: Photobooth 4-Cut',
    description:
      'Di bagian paling bawah halaman tersedia bilik foto 4-cut berbingkai corak Jawa sebagai kenang-kenangan setelah selesai menelusuri pameran.',
  },
] as const;

export function WelcomePhotoboothGuide({ skipAutoOpen = false }: WelcomePhotoboothGuideProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    hasShownOnThisPageLoad = true;
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (
      skipAutoOpen ||
      hasShownOnThisPageLoad ||
      typeof window === 'undefined' ||
      window.location.hash === '#photobooth'
    ) {
      return;
    }

    const timer = setTimeout(() => {
      hasShownOnThisPageLoad = true;
      setIsOpen(true);
    }, 450);

    return () => clearTimeout(timer);
  }, [skipAutoOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-guide-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto md:overflow-hidden rounded-2xl bg-[#14110E] border border-[#C5A059]/45 shadow-[0_28px_80px_rgba(0,0,0,0.9),0_0_32px_rgba(197,160,89,0.12)] grid grid-cols-1 md:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup buku panduan"
          className="absolute top-3.5 right-3.5 z-20 p-1.5 rounded-lg text-[#A89F91] hover:text-[#F4EFE6] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Book Cover Panel (Non-interactive) */}
        <div className="md:col-span-4 relative bg-[#0C0907] p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-[#C5A059]/25 md:shadow-[inset_-18px_0_28px_rgba(0,0,0,0.65)] overflow-hidden select-none">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage: "url('/images/batik-parang.png')",
              backgroundRepeat: 'repeat',
              backgroundSize: '140px 140px',
            }}
          />
          <div className="absolute inset-2.5 border border-[#C5A059]/20 rounded-xl pointer-events-none" />

          <div className="relative z-10 space-y-4 pr-6 md:pr-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#C5A059] block">
              BUKU PANDUAN
            </span>

            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <Image
                src="/images/logo/nuswara-emblem.png"
                alt="NUSWARA"
                width={44}
                height={44}
                className="w-11 h-11 object-contain drop-shadow-[0_0_12px_rgba(197,160,89,0.3)] shrink-0"
              />
              <div>
                <p className="font-royal text-2xl font-bold text-[#F4EFE6] tracking-wide leading-none">
                  NUSWARA
                </p>
                <p className="text-xs text-[#A89F91] font-sans mt-1.5 leading-relaxed">
                  Museum Digital Jawa Tengah
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-[10px] font-mono text-[#8D8375] uppercase tracking-[0.18em]">
            Alur Kunjungan Pameran
          </p>
        </div>

        {/* Right Reading Page (Read-only Guide) */}
        <div className="md:col-span-8 relative bg-[#16120E] p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="pr-8 space-y-1.5">
              <h2
                id="welcome-guide-title"
                className="font-royal text-xl sm:text-2xl font-bold text-[#F4EFE6] leading-snug"
              >
                Panduan Menjelajahi Pameran
              </h2>
              <p className="text-xs sm:text-sm text-[#A89F91] leading-relaxed font-sans">
                Nikmati perjalanan budaya Jawa Tengah secara berurutan dari atas ke bawah:
              </p>
            </div>

            <ol className="space-y-3">
              {EXHIBITION_GUIDE_ITEMS.map((item) => (
                <li
                  key={item.number}
                  className="flex items-start gap-3 pb-3 border-b border-[#C5A059]/12 last:border-b-0 last:pb-0"
                >
                  <span className="text-[11px] font-mono text-[#C5A059] font-semibold pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-sans font-semibold text-[#F4EFE6]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#B9B0A3] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-4 border-t border-[#C5A059]/20 flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="py-2.5 px-5 rounded-xl bg-[#C5A059] hover:bg-[#D5B36E] text-[#0C0A08] font-bold text-xs font-sans tracking-wide transition-colors cursor-pointer"
            >
              Mulai Jelajahi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomePhotoboothGuide;
