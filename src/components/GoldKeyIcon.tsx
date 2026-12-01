import React, { useId } from 'react';

interface GoldKeyIconProps {
  available: boolean;
  index: number;
}

export const GoldKeyIcon: React.FC<GoldKeyIconProps> = ({ available, index }) => {
  const uid = useId();
  const gradId = `key-gold-${index}-${uid}`;
  const shadeId = `key-shade-${index}-${uid}`;

  return (
    <div
      className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12"
      aria-hidden="true"
    >
      {/* Alojamento escuro sutil visível quando a chave é consumida */}
      <div
        className={`absolute inset-1 rounded-full border transition-all duration-500 ${
          available
            ? 'border-[#FFD76A]/25 bg-[#FFD76A]/[0.06] shadow-[0_0_18px_rgba(255,215,106,0.22)]'
            : 'border-white/[0.08] bg-[#0B0D12]/80 shadow-inner'
        }`}
      />

      {/* Ilustração da chave dourada com desaparecimento suave ao ser usada */}
      <svg
        viewBox="0 0 64 64"
        className={`relative w-8 h-8 sm:w-9 sm:h-9 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          available
            ? 'opacity-100 scale-100 translate-y-0 rotate-0 drop-shadow-[0_4px_10px_rgba(212,175,55,0.45)]'
            : 'opacity-0 scale-50 -translate-y-2.5 rotate-12 pointer-events-none'
        }`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF6CC" />
            <stop offset="38%" stopColor="#FFD76A" />
            <stop offset="72%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8C640B" />
          </linearGradient>
          <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B88814" />
            <stop offset="100%" stopColor="#5E4206" />
          </linearGradient>
        </defs>

        {/* Cabeça ornamentada da chave */}
        <circle
          cx="20"
          cy="22"
          r="12"
          fill={`url(#${gradId})`}
          stroke="#FFF4BE"
          strokeWidth="1.2"
        />
        <circle
          cx="20"
          cy="22"
          r="5.5"
          fill="#0E1015"
          stroke={`url(#${shadeId})`}
          strokeWidth="1.3"
        />
        {/* Brilho metálico no aro */}
        <path
          d="M12.5 16.5A9.5 9.5 0 0 1 24 13"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Colarinho decorativo */}
        <rect
          x="28"
          y="25.5"
          width="6"
          height="9"
          rx="2"
          transform="rotate(-45 31 30)"
          fill={`url(#${gradId})`}
        />

        {/* Haste e dentes da chave em diagonal */}
        <path
          d="M28.5 30.5L51 53l4.5-4.5-3.5-3.5 3-3-3.5-3.5-3 3-4.5-4.5 2.5-2.5-3-3-3 3-7.5-7.5z"
          fill={`url(#${gradId})`}
          stroke="#7A5608"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M31 31L51 51"
          stroke="#FFF8DC"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
