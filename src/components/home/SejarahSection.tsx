'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { sectionNumber } from '@/lib/sections';

const HISTORY_CHAPTERS = [
  {
    id: 1,
    chronology: '01. Kerajaan Mataram Kuno',
    period: 'Abad VIII — X M',
    chapterTag: 'BABAK 01 // MATARAM KUNO',
    title: 'Era Keagungan Candi & Pemujaan Semesta',
    image: '/images/editorial/candi-relief.jpg',
    catalogNo: '0824-BDR',
    location: 'MAGELANG',
    imageLabel: 'RELIEF CANDI BOROBUDUR • ABAD VIII MASEHI',
    imageCaption: 'Guratan batu andesit yang memahat doa dan perjalanan spiritual manusia Jawa.',
    dropCapLetter: 'P',
    narrative: 'embangunan Candi Borobudur oleh Dinasti Syailendra dan Candi Prambanan oleh Rakai Pikatan meletakkan fondasi kosmologi agung yang memuliakan harmoni antara manusia, semesta alam, dan Sang Pencipta melalui mahakarya batu andesit abadi.',
    philosophicalQuote: 'Kearifan Mataram Kuno mengajarkan bahwa perbedaan keyakinan bukan jurang pemisah, melainkan dua sayap doa yang mengantarkan kemakmuran peradaban.',
    ctaLabel: 'Baca Kisah Mataram Kuno',
    ctaLink: '/sejarah/era-keagungan-candi',
  },
  {
    id: 2,
    chronology: '02. Kesultanan Islam',
    period: 'Abad XV — XVII M',
    chapterTag: 'BABAK 02 // KESULTANAN ISLAM',
    title: 'Akulturasi Wayang Kulit & Tembang Macapat',
    image: '/images/editorial/monumen-demak.jpg',
    catalogNo: '1479-DMK',
    location: 'DEMAK & SURAKARTA',
    imageLabel: 'MASJID AGUNG DEMAK & WAYANG WALI',
    imageCaption: 'Gamelan, tembang macapat, dan wayang purwa menjadi jembatan syiar budi pekerti luhur.',
    dropCapLetter: 'P',
    narrative: 'ara wali menggubah wayang purwa dan gamelan laras slendro-pelog menjadi wahana dakwah kultural. Munculnya serat-serat piwulang keraton merajut persaudaraan di tanah pesisir hingga pedalaman Jawa, menyatukan rasa batin masyarakat.',
    philosophicalQuote: 'Agama ageming aji: ajaran luhur bersemi subur ketika dipeluk dengan rasa tepa selira dan kearifan bahasa ibu.',
    ctaLabel: 'Baca Kisah Kesultanan Islam',
    ctaLink: '/sejarah/akulturasi-wayang-kulit',
  },
  {
    id: 3,
    chronology: '03. Ksatria Modern',
    period: 'Abad XIX — XXI M',
    chapterTag: 'BABAK 03 // KSATRIA MODERN',
    title: 'Ksatria Modern: Literasi, Pendidikan, & Kelestarian',
    image: '/images/editorial/tokoh-kartini.jpg',
    catalogNo: '1879-KRT',
    location: 'JEPARA & YOGYAKARTA',
    imageLabel: 'MANUSKRIP EMAS PERGERAKAN BANGSA',
    imageCaption: 'Goresan pena emansipasi dan pendidikan yang membangkitkan akal budi luhur bangsa.',
    dropCapLetter: 'P',
    narrative: 'erjuangan Pangeran Diponegoro, R.A. Kartini, hingga Ki Hadjar Dewantara menegakkan martabat batin bangsa. Hari ini, Nuswara meneruskan estafet nilai tersebut ke ranah digital agar kearifan Jawa terus bertunas di masa depan.',
    philosophicalQuote: 'Habis gelap terbitlah terang: warisan leluhur bukan abu mati yang disembah, melainkan api kebajikan yang terus kita rawat nyalanya.',
    ctaLabel: 'Baca Kisah Ksatria Modern',
    ctaLink: '/sejarah/ksatria-modern',
  },
];

export function SejarahSection() {
  const [activeHistoryChapter, setActiveHistoryChapter] = useState<number>(1);
  const currentChapter = HISTORY_CHAPTERS.find((c) => c.id === activeHistoryChapter) || HISTORY_CHAPTERS[0];

  return (
      <section id="sejarah" className="bg-[#F3EFE6] text-[#1C1814] py-20 sm:py-24 scroll-mt-20 border-b border-[#1C1814]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Full-width Section Header */}
          <div className="border-b border-[#1C1814]/15 pb-8 mb-12">
            <ScrollReveal direction="up" distance={30}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8C6D32] font-bold block">
                    [ ARSIP // {sectionNumber('sejarah')} ] — KILAS SEJARAH JAWA TENGAH
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1814] leading-[1.05]">
                    Berabad-abad cerita, <br />
                    <span className="italic font-normal text-[#8C6D32]">satu tanah yang sama.</span>
                  </h2>
                </div>
                <p className="text-sm text-[#574F44] leading-relaxed font-sans max-w-md">
                  Dari dataran vulkanik Dieng hingga keraton Surakarta, Jawa Tengah menjadi episentrum bertemunya spiritualitas Hindu-Buddha, kearifan animisme purba, dan peradaban Islam Nusantara.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Chronology Navigation Tabs (Horizontal Stepper) */}
          <ScrollReveal direction="up" distance={20} delay={50}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10 border border-[#1C1814]/15 p-2 bg-[#EAE3D5]/60 rounded-2xl">
              {HISTORY_CHAPTERS.map((ch, idx) => {
                const isActive = ch.id === activeHistoryChapter;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveHistoryChapter(ch.id)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-left transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'bg-[#F3EFE6] border-[#8C6D32]/50 shadow-sm text-[#1C1814]'
                        : 'border-transparent text-[#574F44] hover:bg-[#EAE3D5] hover:text-[#1C1814]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#8C6D32] text-[#F3EFE6]'
                          : 'bg-[#1C1814]/10 text-[#574F44]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`text-xs sm:text-sm font-royal font-bold block truncate ${
                          isActive ? 'text-[#1C1814]' : 'text-[#574F44]'
                        }`}
                      >
                        {ch.chronology.replace(/^\d+\.\s*/, '')}
                      </span>
                      <span className="text-[10px] font-mono text-[#8C6D32] block truncate">
                        {ch.period}
                      </span>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#8C6D32] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* 2-Column Balanced Editorial Stage (Visual Artifact Placard + Rich Story & Actions) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Kolom Kiri: Artefak Visual & Museum Catalog Placard (6 cols) */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="up" distance={30} delay={100}>
                <div className="border border-[#1C1814]/20 p-3 sm:p-4 bg-[#EAE3D5] rounded-2xl shadow-sm overflow-hidden">
                  <div className="relative aspect-[16/11] bg-[#1C1814]/10 rounded-xl overflow-hidden">
                    <Image
                      src={currentChapter.image}
                      alt={currentChapter.imageLabel}
                      fill
                      sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 48vw, 590px"
                      className="object-cover hover:scale-102 transition-transform duration-700"
                    />
                  </div>
                  <div className="pt-3.5 pb-1 px-1">
                    <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#1C1814] font-bold block">
                      {currentChapter.imageLabel}
                    </span>
                    <p className="font-editorial italic text-xs sm:text-sm text-[#574F44] mt-1.5 leading-relaxed">
                      {currentChapter.imageCaption}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Kolom Kanan: Narasi Editorial & Aksi (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="up" distance={30} delay={150}>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C6D32] font-bold block">
                    {currentChapter.chapterTag}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1814] leading-tight mt-1.5">
                    {currentChapter.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#4A3F35] leading-relaxed font-sans">
                  <span className="float-left text-4xl sm:text-5xl font-editorial font-bold leading-none pr-3 pt-1 text-[#8C6D32]">
                    {currentChapter.dropCapLetter}
                  </span>
                  {currentChapter.narrative}
                </p>

                <blockquote className="border-l-2 border-[#8C6D32] pl-4 py-1 italic font-editorial text-sm sm:text-base text-[#4A3F35] leading-relaxed">
                  &ldquo;{currentChapter.philosophicalQuote}&rdquo;
                </blockquote>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Primary Colored Button: Direktori Sejarah */}
                  <Link
                    href="/sejarah"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#8C6D32] hover:bg-[#6D5424] text-[#F3EFE6] font-bold text-xs font-mono uppercase tracking-wider transition-all shadow-md cursor-pointer rounded-xl group"
                  >
                    <BookOpen className="w-4 h-4 text-[#F3EFE6]" />
                    <span>Buka Direktori Sejarah</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {/* Secondary Uncolored Button: Bab Terpilih */}
                  <Link
                    href={currentChapter.ctaLink}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#1C1814]/30 hover:border-[#1C1814] text-[#1C1814] hover:bg-[#1C1814]/5 text-xs font-mono uppercase tracking-wider transition-colors rounded-xl cursor-pointer"
                  >
                    <span>{currentChapter.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
  );
}
