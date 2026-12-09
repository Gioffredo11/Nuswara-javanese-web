import React from 'react';
import { Camera } from 'lucide-react';
import { PhotoboothCulturalFrame } from '@/data/photoboothFrames';

interface PhotoboothStripPreviewProps {
  frame: PhotoboothCulturalFrame;
  photos: string[];
  stripUrl: string | null;
  customText?: string;
  customSubtext?: string;
}

/**
 * PhotoboothStripPreview: Live responsive preview of the 4-cut vertical strip (1:3 format).
 * Changes background, borders, typography, and ornaments dynamically when a new frame is selected.
 */
export function PhotoboothStripPreview({
  frame,
  photos,
  stripUrl,
  customText,
  customSubtext,
}: PhotoboothStripPreviewProps) {
  const requiredCount = frame.overlayImage?.photoCount ?? 4;

  // If high-resolution strip canvas has already rendered the complete PNG, display it
  if (stripUrl && photos.length >= requiredCount) {
    const outHeight = frame.overlayImage
      ? Math.round(800 * (frame.overlayImage.height / frame.overlayImage.width))
      : 2400;
    return (
      <div className="relative group transition-all duration-300">
        <img
          src={stripUrl}
          alt={`Hasil Photo Strip ${requiredCount}-Cut ${frame.name}`}
          className="max-h-[540px] w-auto rounded-lg shadow-2xl border-2 border-stone-800/20 object-contain mx-auto"
        />
        <div className="absolute top-2 right-2 bg-stone-900/85 backdrop-blur-xs text-[10px] font-mono text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 opacity-0 group-hover:opacity-100 transition-opacity">
          800 × {outHeight} PNG High-Res
        </div>
      </div>
    );
  }

  // Live preview for transparent PNG overlay frames (Christmas Edition)
  if (frame.overlayImage) {
    const overlay = frame.overlayImage;
    return (
      <div
        style={{ aspectRatio: `${overlay.width} / ${overlay.height}` }}
        className="w-52 sm:w-56 relative rounded-lg overflow-hidden shadow-2xl transition-all duration-300"
      >
        {overlay.slots.map((slot, idx) => {
          const photo = photos[idx];
          return (
            <div
              key={idx}
              style={{
                left: `${slot.x * 100}%`,
                top: `${slot.y * 100}%`,
                width: `${slot.w * 100}%`,
                height: `${slot.h * 100}%`,
                backgroundColor: frame.palette.cardBg,
              }}
              className="absolute z-0 overflow-hidden flex flex-col items-center justify-center"
            >
              {photo ? (
                <img
                  src={photo}
                  alt={`Snap pose ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-1">
                  <Camera
                    style={{ color: frame.palette.accentGold }}
                    className="w-3.5 h-3.5 mb-0.5 opacity-75"
                  />
                  <span
                    style={{ color: frame.palette.textSecondary }}
                    className="text-[9px] font-mono"
                  >
                    Pose #{idx + 1}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        <img
          src={overlay.src}
          alt={frame.name}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10 select-none"
        />
      </div>
    );
  }

  const slots = [0, 1, 2, 3];

  return (
    <div
      style={{
        backgroundColor: frame.palette.background,
        borderColor: frame.palette.borderOuter,
      }}
      className="w-56 sm:w-60 rounded-xl border-4 shadow-xl p-3 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
    >
      {/* Background SVG Motif Watermark */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `url("/images/patterns/${frame.id}.svg")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Decorative Inner Border Line */}
      <div
        style={{ borderColor: frame.palette.borderInner }}
        className="absolute inset-1.5 border pointer-events-none rounded-lg opacity-70"
      />

      {/* Top Header Branding - Minimalist NUSWARA only */}
      <div className="relative text-center py-2.5 z-10">
        <h4
          style={{ color: frame.palette.textPrimary }}
          className="font-serif font-bold text-base tracking-widest leading-none"
        >
          NUSWARA
        </h4>
      </div>

      {/* 4 Photo Cut Slots */}
      <div className="relative space-y-2 z-10 px-1">
        {slots.map((idx) => {
          const photo = photos[idx];
          return (
            <div key={idx} className="relative">
              <div
                style={{
                  borderColor: frame.palette.borderInner,
                  backgroundColor: frame.palette.cardBg,
                }}
                className="aspect-[4/3] rounded-md border-2 overflow-hidden flex flex-col items-center justify-center relative shadow-sm"
              >
                {photo ? (
                  <img
                    src={photo}
                    alt={`Snap pose ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-2">
                    <Camera
                      style={{ color: frame.palette.accentGold }}
                      className="w-4 h-4 mb-1 opacity-70"
                    />
                    <span
                      style={{ color: frame.palette.textSecondary }}
                      className="text-[10px] font-mono"
                    >
                      Pose #{idx + 1}
                    </span>
                  </div>
                )}

                {/* Inner corner accents */}
                <div
                  style={{ borderColor: frame.palette.accentGold }}
                  className="absolute top-1 left-1 w-2 h-2 border-t border-l opacity-80"
                />
                <div
                  style={{ borderColor: frame.palette.accentGold }}
                  className="absolute top-1 right-1 w-2 h-2 border-t border-r opacity-80"
                />
                <div
                  style={{ borderColor: frame.palette.accentGold }}
                  className="absolute bottom-1 left-1 w-2 h-2 border-b border-l opacity-80"
                />
                <div
                  style={{ borderColor: frame.palette.accentGold }}
                  className="absolute bottom-1 right-1 w-2 h-2 border-b border-r opacity-80"
                />
              </div>

              {/* Divider ornament between photos */}
              {idx < 3 && (
                <div className="flex items-center justify-center gap-1.5 my-1 opacity-60">
                  <div
                    style={{ backgroundColor: frame.palette.borderInner }}
                    className="h-px flex-1"
                  />
                  <span
                    style={{ color: frame.palette.accentGold }}
                    className="text-[8px]"
                  >
                    ✦
                  </span>
                  <div
                    style={{ backgroundColor: frame.palette.borderInner }}
                    className="h-px flex-1"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Footer with Signature */}
      <div className="relative pt-3 pb-2 z-10 px-1 border-t border-dashed mt-2 border-stone-600/30 text-center">
        {customText?.trim() || customSubtext?.trim() ? (
          <div className="space-y-0.5 mb-1.5">
            {customText?.trim() && (
              <span
                style={{ color: frame.palette.accentGold }}
                className="text-[8.5px] font-mono uppercase tracking-wider block font-semibold"
              >
                {customText.trim()}
              </span>
            )}
            {customSubtext?.trim() && (
              <p
                style={{ color: frame.palette.textSecondary }}
                className="text-[9px] font-serif italic leading-snug"
              >
                {customSubtext.trim()}
              </p>
            )}
          </div>
        ) : null}
        <div className="flex items-center justify-center gap-1.5 py-0.5">
          <span
            style={{ color: frame.palette.accentGold }}
            className="text-[9.5px] font-mono tracking-widest uppercase font-bold"
          >
            ✦ NUSWARA ✦
          </span>
        </div>
      </div>
    </div>
  );
}
