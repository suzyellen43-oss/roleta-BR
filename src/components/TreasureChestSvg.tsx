import React, { useId } from 'react';

export type ChestVisualState = 'closed' | 'opening' | 'opened';

interface TreasureChestSvgProps {
  state: ChestVisualState;
  variant?: 'card' | 'modal';
}

export const TreasureChestSvg: React.FC<TreasureChestSvgProps> = ({
  state,
  variant = 'card',
}) => {
  const uid = useId();
  const isOpenOrOpening = state === 'opening' || state === 'opened';

  const sizeClasses =
    variant === 'modal'
      ? 'w-28 h-24 sm:w-32 sm:h-28'
      : 'w-[76px] h-[66px] sm:w-[104px] sm:h-[90px]';

  return (
    <svg
      viewBox="0 0 140 124"
      className={`${sizeClasses} overflow-visible select-none`}
      aria-hidden="true"
    >
      <defs>
        {/* Madeira escura / obsidiana da caixa */}
        <linearGradient id={`chest-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A1E1B" />
          <stop offset="55%" stopColor="#191316" />
          <stop offset="100%" stopColor="#0D0B0F" />
        </linearGradient>

        <linearGradient id={`chest-side-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B1414" />
          <stop offset="100%" stopColor="#09080C" />
        </linearGradient>

        <linearGradient id={`chest-lid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2922" />
          <stop offset="50%" stopColor="#231919" />
          <stop offset="100%" stopColor="#120E12" />
        </linearGradient>

        {/* Dourado metálico das ferragens e fechadura */}
        <linearGradient id={`chest-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF6CC" />
          <stop offset="32%" stopColor="#FFD76A" />
          <stop offset="68%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A620B" />
        </linearGradient>

        <linearGradient id={`chest-gold-dark-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6BC42" />
          <stop offset="55%" stopColor="#AD8116" />
          <stop offset="100%" stopColor="#5F4307" />
        </linearGradient>

        {/* Luz interna dourada e laranja ao abrir */}
        <radialGradient id={`chest-inner-glow-${uid}`} cx="50%" cy="65%" r="55%">
          <stop offset="0%" stopColor="#FFF8DC" stopOpacity="1" />
          <stop offset="38%" stopColor="#FFD76A" stopOpacity="0.88" />
          <stop offset="72%" stopColor="#F04E18" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F04E18" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`chest-beam-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFD76A" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#F04E18" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F04E18" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`chest-shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sombra realista na base */}
      <ellipse cx="70" cy="111" rx="54" ry="9" fill={`url(#chest-shadow-${uid})`} />

      {/* =================================================
          LUZ INTERNA QUANDO ABERTO / ABRINDO
         ================================================= */}
      {isOpenOrOpening && (
        <g>
          <polygon
            points="28,62 112,62 126,10 14,10"
            fill={`url(#chest-beam-${uid})`}
          />
          <ellipse
            cx="70"
            cy="58"
            rx="42"
            ry="15"
            fill={`url(#chest-inner-glow-${uid})`}
          />
        </g>
      )}

      {/* =================================================
          CORPO INFERIOR DO BAÚ (3D)
         ================================================= */}
      {/* Interior escuro da abertura (visível quando aberto) */}
      {isOpenOrOpening && (
        <path
          d="M 22 60 L 118 60 L 110 49 L 30 49 Z"
          fill="#2B1C09"
          stroke={`url(#chest-gold-${uid})`}
          strokeWidth="1.2"
        />
      )}

      {/* Lateral direita em perspectiva 3D */}
      <path
        d="M 110 60 L 124 53 L 122 97 L 108 106 Z"
        fill={`url(#chest-side-${uid})`}
        stroke="#5A4010"
        strokeWidth="0.9"
      />
      {/* Alça metálica na lateral */}
      <ellipse
        cx="117"
        cy="78"
        rx="4"
        ry="5.5"
        fill="none"
        stroke={`url(#chest-gold-dark-${uid})`}
        strokeWidth="2.2"
      />

      {/* Face frontal principal do baú */}
      <path
        d="M 20 60 L 110 60 L 108 106 L 22 106 Z"
        fill={`url(#chest-body-${uid})`}
        stroke={`url(#chest-gold-dark-${uid})`}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Tábuas horizontais sutis */}
      <line x1="21" y1="76" x2="109" y2="76" stroke="#08070B" strokeOpacity="0.65" strokeWidth="1.4" />
      <line x1="22" y1="91" x2="108" y2="91" stroke="#08070B" strokeOpacity="0.65" strokeWidth="1.4" />

      {/* Tiras verticais douradas reforçadas */}
      <path d="M 33 60 L 40 60 L 40 106 L 34 106 Z" fill={`url(#chest-gold-${uid})`} />
      <path d="M 90 60 L 97 60 L 96 106 L 90 106 Z" fill={`url(#chest-gold-${uid})`} />

      {/* Cantoneiras metálicas douradas */}
      <path d="M 20 60 L 26 60 L 27 106 L 22 106 Z" fill={`url(#chest-gold-dark-${uid})`} />
      <path d="M 104 60 L 110 60 L 108 106 L 103 106 Z" fill={`url(#chest-gold-dark-${uid})`} />

      {/* Aro dourado horizontal superior do corpo */}
      <rect
        x="19"
        y="57"
        width="92"
        height="6"
        rx="2"
        fill={`url(#chest-gold-${uid})`}
        stroke="#6B4A08"
        strokeWidth="0.8"
      />

      {/* =================================================
          TAMPA ARQUEADA 3D (FECHA / ABRE SUAVEMENTE)
         ================================================= */}
      <g
        className={state === 'opening' ? 'animate-lid-swing' : undefined}
        style={
          state === 'opened'
            ? {
                transformBox: 'fill-box',
                transformOrigin: '20% 50%',
                transform: 'translate3d(-4px, -16px, 0) rotate(-13deg)',
              }
            : undefined
        }
      >
        {/* Profundidade lateral direita da tampa */}
        <path
          d="M 110 57 C 110 40, 102 29, 88 26 L 104 21 C 116 24, 124 35, 124 51 L 110 57 Z"
          fill={`url(#chest-side-${uid})`}
          stroke="#6B4A08"
          strokeWidth="0.9"
        />

        {/* Arco frontal da tampa */}
        <path
          d="M 19 57 C 19 36, 33 25, 65 25 C 97 25, 111 36, 111 57 Z"
          fill={`url(#chest-lid-${uid})`}
          stroke={`url(#chest-gold-${uid})`}
          strokeWidth="1.6"
        />

        {/* Curvatura superior / brilho de madeira */}
        <path
          d="M 28 45 C 34 33, 47 29, 65 29 C 83 29, 96 33, 102 45"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Faixas douradas curvas sobre a tampa */}
        <path
          d="M 33 57 C 33 40, 38 30, 44 27 L 50 26 C 44 30, 40 40, 40 57 Z"
          fill={`url(#chest-gold-${uid})`}
        />
        <path
          d="M 90 57 C 90 40, 86 30, 80 26 L 86 27 C 92 30, 97 40, 97 57 Z"
          fill={`url(#chest-gold-${uid})`}
        />

        {/* Aro frontal inferior da tampa */}
        <rect
          x="18"
          y="52"
          width="94"
          height="6.5"
          rx="2.5"
          fill={`url(#chest-gold-${uid})`}
          stroke="#724F08"
          strokeWidth="0.8"
        />

        {/* Rebites dourados */}
        <circle cx="36.5" cy="55.2" r="1.4" fill="#FFF6CC" />
        <circle cx="93.5" cy="55.2" r="1.4" fill="#FFF6CC" />

        {/* Fechadura realista central (acompanha a aba da tampa quando fechado) */}
        <g transform="translate(65, 58)">
          <path
            d="M -10 -7 L 10 -7 L 11 5 C 11 11, 5 15, 0 16 C -5 15, -11 11, -11 5 Z"
            fill={`url(#chest-gold-${uid})`}
            stroke="#5D3F06"
            strokeWidth="1.2"
          />
          <circle cx="0" cy="1.5" r="2.6" fill="#0E1015" />
          <path d="M -1.5 2.5 L 1.5 2.5 L 2.2 8.5 L -2.2 8.5 Z" fill="#0E1015" />
          <circle cx="-4" cy="-3.5" r="1" fill="#FFF8DC" />
          <circle cx="4" cy="-3.5" r="1" fill="#FFF8DC" />
        </g>
      </g>

      {/* Luz sutil laranja na borda inferior quando fechado ou abrindo */}
      <ellipse
        cx="70"
        cy="108"
        rx="40"
        ry="3"
        fill="#F04E18"
        opacity={isOpenOrOpening ? '0.45' : '0.18'}
      />
    </svg>
  );
};
