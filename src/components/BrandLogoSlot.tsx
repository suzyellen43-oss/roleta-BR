import React, { useState } from 'react';
import { CHEST_APP_CONFIG } from '../config';

export const BrandLogoSlot: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const logoUrl = CHEST_APP_CONFIG.BRAND.LOGO_IMAGE_URL.trim();
  const showImage = Boolean(logoUrl) && !imgError;

  return (
    <div className="flex items-center justify-center mb-2.5 sm:mb-3">
      {showImage ? (
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#FFD76A]/80 shadow-[0_0_32px_rgba(240,78,24,0.65),0_10px_24px_rgba(0,0,0,0.45)] bg-[#141923]">
          <img
            src={logoUrl}
            alt={CHEST_APP_CONFIG.BRAND.LOGO_ALT}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.06]"
          />
        </div>
      ) : (
        <div
          aria-label={CHEST_APP_CONFIG.BRAND.LOGO_ALT}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#151821]/90 border border-[#F04E18]/30 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" aria-hidden="true">
            <defs>
              <linearGradient id="brand-crest-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF3BF" />
                <stop offset="50%" stopColor="#FFD76A" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
            <path
              d="M14 2L24 7v7c0 6.2-4.2 10.7-10 12.5C8.2 24.7 4 20.2 4 14V7l10-5z"
              fill="#0E1015"
              stroke="url(#brand-crest-gold)"
              strokeWidth="1.8"
            />
            <path
              d="M14 7.5l4.2 5-4.2 6-4.2-6 4.2-5z"
              fill="#F04E18"
            />
          </svg>
          <span className="font-display font-extrabold text-xs sm:text-sm tracking-[0.18em] text-white uppercase whitespace-nowrap">
            {CHEST_APP_CONFIG.BRAND.PLACEHOLDER_LABEL}
          </span>
        </div>
      )}
    </div>
  );
};
