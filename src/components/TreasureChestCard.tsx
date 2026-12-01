import React from 'react';
import { TreasureChestSvg, ChestVisualState } from './TreasureChestSvg';
import { CHEST_APP_CONFIG } from '../config';

interface TreasureChestCardProps {
  chestNumber: number;
  state: ChestVisualState;
  openOrder: number | null;
  isLocked: boolean;
  onSelect: (chestNumber: number) => void;
}

export const TreasureChestCard: React.FC<TreasureChestCardProps> = ({
  chestNumber,
  state,
  openOrder,
  isLocked,
  onSelect,
}) => {
  const isOpened = state === 'opened';
  const isOpening = state === 'opening';
  const isDisabled = isOpened || isOpening || isLocked;
  const isPrizeChest = isOpened && openOrder === 2;
  const isEmptyChest = isOpened && (openOrder === 1 || openOrder === 3);

  const floatDelay = `${((chestNumber - 1) * 0.35).toFixed(2)}s`;

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => onSelect(chestNumber)}
      aria-label={
        isPrizeChest
          ? `${CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PREFIX} ${chestNumber}: ${CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PRIZE_TEXT}`
          : isEmptyChest
            ? `${CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PREFIX} ${chestNumber}: ${CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_EMPTY_TEXT}`
            : `Abrir ${CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PREFIX} ${chestNumber}`
      }
      className={`group relative w-full rounded-2xl p-2 sm:p-3.5 flex flex-col items-center justify-between transition-all duration-200 select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-[#FFD76A] focus-visible:outline-offset-2 ${
        isPrizeChest
          ? 'bg-gradient-to-b from-[#4C2510] via-[#2A1D16] to-[#1A202C] border-2 border-[#FFD76A] shadow-[0_0_30px_rgba(255,215,106,0.34)] cursor-default'
          : isOpened
            ? 'bg-[#181E2A]/90 border border-white/15 cursor-not-allowed shadow-inner'
            : isOpening
              ? 'bg-gradient-to-b from-[#3A1E12] to-[#1A212E] border-2 border-[#FF6E3B] shadow-[0_0_34px_rgba(240,78,24,0.55)] cursor-wait'
              : isLocked
                ? 'bg-gradient-to-b from-[#212938] to-[#161C27] border border-[#F04E18]/35 opacity-90 cursor-wait'
                : 'bg-gradient-to-b from-[#252E3F] via-[#1C2332] to-[#151B26] border border-[#F04E18]/55 hover:border-[#FF7A3D] hover:shadow-[0_0_30px_rgba(240,78,24,0.38)] active:scale-[0.97] active:border-[#FFD76A] active:shadow-[0_0_32px_rgba(240,78,24,0.5)] cursor-pointer shadow-[0_12px_26px_-10px_rgba(0,0,0,0.65)]'
      }`}
      style={{ touchAction: 'manipulation' }}
    >
      {/* Holofote quente permanente nos baús disponíveis (estilo cards vibrantes MaxBet) */}
      {!isOpened && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200 ${
            isOpening ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
          }`}
          style={{
            background: isOpening
              ? 'radial-gradient(circle at 50% 44%, rgba(255, 118, 46, 0.42) 0%, rgba(255, 215, 106, 0.2) 48%, transparent 78%)'
              : 'radial-gradient(circle at 50% 42%, rgba(240, 78, 24, 0.26) 0%, rgba(255, 195, 70, 0.12) 48%, transparent 76%)',
          }}
        />
      )}

      {/* Brilho dourado no baú premiado */}
      {isPrizeChest && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255, 215, 106, 0.32) 0%, rgba(240, 78, 24, 0.16) 52%, transparent 80%)',
          }}
        />
      )}

      {/* Ilustração 3D do baú + sobreposição do resultado */}
      <div
        className={`relative z-10 w-full flex items-center justify-center pt-1 pb-1.5 sm:pt-1.5 sm:pb-2 ${
          state === 'closed' && !isLocked
            ? 'animate-chest-float'
            : isOpening
              ? 'animate-chest-opening'
              : ''
        }`}
        style={{ '--float-delay': floatDelay } as React.CSSProperties}
      >
        <div className={`transition-opacity duration-300 ${isEmptyChest ? 'opacity-45' : 'opacity-100'}`}>
          <TreasureChestSvg state={state} variant="card" />
        </div>

        {/* Texto "Vazio" no meio do 1º e 3º baú aberto */}
        {isEmptyChest && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-1 animate-page-enter">
            <span className="px-2.5 py-1 rounded-lg bg-[#141923]/92 border border-white/20 text-[11px] sm:text-xs font-bold tracking-[0.06em] uppercase text-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.6)]">
              {CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_EMPTY_TEXT}
            </span>
          </div>
        )}

        {/* Texto do prêmio em cima do 2º baú aberto */}
        {isPrizeChest && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-0.5 sm:px-1 animate-page-enter">
            <div className="w-full rounded-xl bg-[#161B25]/92 border border-[#FFD76A] px-1.5 py-1.5 sm:px-2.5 sm:py-2 shadow-[0_6px_20px_rgba(0,0,0,0.75),0_0_16px_rgba(255,215,106,0.35)]">
              <p className="text-[9.5px] leading-[1.25] sm:text-xs sm:leading-snug font-extrabold text-[#FFD76A] tracking-tight">
                {CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PRIZE_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Identificação: BAÚ 1 até BAÚ 6 */}
      <div className="relative z-10 w-full flex flex-col items-center gap-1 pt-1 border-t border-white/[0.08]">
        <span
          className={`font-display font-extrabold text-[11px] sm:text-sm tracking-[0.08em] uppercase ${
            isPrizeChest ? 'text-[#FFD76A]' : isOpened ? 'text-white/65' : 'text-white'
          }`}
        >
          {CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PREFIX} {chestNumber}
        </span>

        {isOpened && (
          <span
            className={`text-[9px] sm:text-[10px] font-extrabold tracking-[0.12em] uppercase ${
              isPrizeChest
                ? 'px-2 py-0.5 rounded-md bg-[#16B854] text-white shadow-[0_2px_10px_rgba(22,184,84,0.45)]'
                : 'text-[#FF7A45]'
            }`}
          >
            {isPrizeChest
              ? CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_PRIZE_TAG
              : CHEST_APP_CONFIG.PAGE_TEXTS.CHEST_OPENED_TAG}
          </span>
        )}
      </div>
    </button>
  );
};
