import React from 'react';

export function SectionDivider({
  number,
  title,
  light = false,
}: {
  number: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  light?: boolean;
}) {
  return (
    <div className="relative py-12 md:py-16 overflow-hidden select-none" aria-hidden="true">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div
            className={`flex-1 h-px ${
              light
                ? 'bg-[#1C1814]/15'
                : 'bg-[#C5A059]/20'
            }`}
          />
          <div
            className={`flex items-center gap-2.5 px-4 py-1.5 border ${
              light
                ? 'bg-[#EAE3D5] border-[#1C1814]/20 text-[#1C1814]'
                : 'bg-[#14110E] border-[#C5A059]/30 text-[#C5A059]'
            }`}
          >
            <span className="text-[10px] text-[#C5A059]">❖</span>
            <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase">
              ARSIP // {number} — {title}
            </span>
          </div>
          <div
            className={`flex-1 h-px ${
              light
                ? 'bg-[#1C1814]/15'
                : 'bg-[#C5A059]/20'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
