import React from 'react';
import { KeyRound } from 'lucide-react';
import { GoldKeyIcon } from './GoldKeyIcon';
import { CHEST_APP_CONFIG } from '../config';

interface KeysStatusPanelProps {
  keysRemaining: number;
}

export const KeysStatusPanel: React.FC<KeysStatusPanelProps> = ({ keysRemaining }) => {
  const keySlots = Array.from({ length: CHEST_APP_CONFIG.TOTAL_KEYS }, (_, i) => i);
  const labelText =
    keysRemaining === 1
      ? CHEST_APP_CONFIG.PAGE_TEXTS.KEYS_LABEL_SINGULAR
      : CHEST_APP_CONFIG.PAGE_TEXTS.KEYS_LABEL_PLURAL;

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-2.5">
      {/* Indicador destacado estilo pill ativa laranja MaxBet */}
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#E6490E] via-[#F04E18] to-[#FF6624] border border-white/25 shadow-[0_8px_22px_rgba(240,78,24,0.4)]"
      >
        <KeyRound className="w-4 h-4 text-[#FFF3BF] shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-bold text-white">
          <strong className="font-display font-extrabold text-[#FFF3BF] tabular-nums mr-1">
            {keysRemaining}
          </strong>
          {labelText}
        </span>
      </div>

      {/* Três chaves douradas posicionadas horizontalmente */}
      <div
        aria-label={`${keysRemaining} de ${CHEST_APP_CONFIG.TOTAL_KEYS} chaves disponíveis`}
        className="flex items-center justify-center gap-3 sm:gap-4"
      >
        {keySlots.map((slotIndex) => (
          <GoldKeyIcon
            key={slotIndex}
            index={slotIndex}
            available={slotIndex < keysRemaining}
          />
        ))}
      </div>
    </div>
  );
};
