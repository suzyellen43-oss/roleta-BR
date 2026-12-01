import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TreasureChestSvg } from './TreasureChestSvg';
import { CHEST_APP_CONFIG, handleContinueClick } from '../config';

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CelebratorySpark {
  id: number;
  left: string;
  top: string;
  color: string;
  size: number;
  tx: string;
  ty: string;
  dur: string;
  delay: string;
}

const MODAL_SPARKS: CelebratorySpark[] = [
  { id: 1, left: '18%', top: '34%', color: '#FFD76A', size: 5, tx: '-26px', ty: '-44px', dur: '2.5s', delay: '0s' },
  { id: 2, left: '82%', top: '32%', color: '#F04E18', size: 5, tx: '24px', ty: '-42px', dur: '2.7s', delay: '0.3s' },
  { id: 3, left: '30%', top: '26%', color: '#F04E18', size: 4, tx: '-18px', ty: '-36px', dur: '2.4s', delay: '0.7s' },
  { id: 4, left: '70%', top: '25%', color: '#FFD76A', size: 4.5, tx: '20px', ty: '-38px', dur: '2.9s', delay: '0.5s' },
  { id: 5, left: '50%', top: '20%', color: '#FFF3BF', size: 4, tx: '4px', ty: '-46px', dur: '2.3s', delay: '1.0s' },
  { id: 6, left: '24%', top: '46%', color: '#FFD76A', size: 3.5, tx: '-22px', ty: '-28px', dur: '2.8s', delay: '1.2s' },
  { id: 7, left: '76%', top: '44%', color: '#F04E18', size: 4, tx: '22px', ty: '-30px', dur: '2.6s', delay: '0.9s' },
];

export const CompletionModal: React.FC<CompletionModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const palette = ['#FFD76A', '#F04E18', '#FFF3BF', '#FF6A36', '#FFFFFF'];

    try {
      confetti({
        particleCount: 75,
        spread: 80,
        startVelocity: 38,
        origin: { x: 0.5, y: 0.52 },
        colors: palette,
        zIndex: 100,
        disableForReducedMotion: true,
      });
    } catch {
      // Ignorar se canvas não estiver disponível
    }

    const secondBurstId = window.setTimeout(() => {
      try {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 60,
          origin: { x: 0.12, y: 0.65 },
          colors: palette,
          zIndex: 100,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 60,
          origin: { x: 0.88, y: 0.65 },
          colors: palette,
          zIndex: 100,
          disableForReducedMotion: true,
        });
      } catch {
        // Ignorar
      }
    }, 200);

    return () => {
      window.clearTimeout(secondBurstId);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0E14]/75 backdrop-blur-md animate-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[395px] rounded-3xl bg-[#161C27] border-2 border-[#F04E18] shadow-[0_0_55px_rgba(240,78,24,0.42),0_25px_60px_rgba(0,0,0,0.8)] text-center overflow-hidden animate-modal-in">
        {/* Faixa superior vibrante estilo barra laranja MaxBet */}
        <div className="relative bg-gradient-to-r from-[#E6490E] via-[#F04E18] to-[#FF6624] pt-5 pb-4 px-5 border-b border-white/15">
          {/* Botão discreto para fechar */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="absolute top-3 right-3 z-20 p-1.5 rounded-full text-white/80 hover:text-white hover:bg-black/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Partículas comemorativas douradas e laranjas */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {MODAL_SPARKS.map((spark) => (
              <span
                key={spark.id}
                className="animate-confetti-spark absolute rounded-full"
                style={
                  {
                    left: spark.left,
                    top: spark.top,
                    width: `${spark.size}px`,
                    height: `${spark.size}px`,
                    backgroundColor: spark.color,
                    boxShadow: `0 0 10px ${spark.color}`,
                    '--tx': spark.tx,
                    '--ty': spark.ty,
                    '--c-dur': spark.dur,
                    '--c-delay': spark.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Ícone tridimensional do baú aberto */}
          <div className="relative z-10 flex justify-center">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full blur-xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 243, 191, 0.45) 0%, rgba(255, 215, 106, 0.2) 55%, transparent 78%)',
                }}
              />
              <TreasureChestSvg state="opened" variant="modal" />
            </div>
          </div>
        </div>

        {/* Corpo do pop-up com alto contraste */}
        <div className="relative z-10 p-5 sm:p-6">
          {/* Título com o prêmio recebido no segundo baú */}
          <h2
            id="completion-modal-title"
            className="font-display font-extrabold text-xl sm:text-2xl leading-snug tracking-tight text-white"
          >
            {CHEST_APP_CONFIG.MODAL_TEXTS.TITLE_LINES.map((line, index) => (
              <span
                key={line}
                className={`block ${index === 0 ? 'text-[#FFD76A] text-base sm:text-lg mb-0.5' : 'text-white'}`}
              >
                {line}
              </span>
            ))}
          </h2>

          {/* Subtítulo com as 3 regras numeradas */}
          <div className="mt-4 rounded-2xl bg-[#1F2736] border border-[#F04E18]/35 px-4 py-3.5 text-left space-y-2.5">
            {CHEST_APP_CONFIG.MODAL_TEXTS.RULES.map((rule, idx) => (
              <div key={rule} className="flex items-start gap-2.5">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-b from-[#FF6A36] to-[#F04E18] text-white font-display font-extrabold text-[11px] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(240,78,24,0.45)]">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-white/95 font-medium leading-snug">
                  {rule.replace(/^\d-\s*/, '')}
                </p>
              </div>
            ))}
          </div>

          {/* Botão verde vibrante estilo MaxBet (ENTRAR) */}
          <div className="mt-5">
            <a
              id="modal-continue-btn"
              href={CHEST_APP_CONFIG.CONTINUE_URL}
              target={CHEST_APP_CONFIG.CONTINUE_TARGET}
              rel={
                CHEST_APP_CONFIG.CONTINUE_TARGET === '_blank'
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) => handleContinueClick(e, CHEST_APP_CONFIG.CONTINUE_URL)}
              className="btn-green-cta group w-full min-h-[52px] px-7 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2.5 font-display font-extrabold text-base sm:text-lg tracking-[0.06em] uppercase whitespace-nowrap cursor-pointer"
            >
              <span>{CHEST_APP_CONFIG.MODAL_TEXTS.CTA_LABEL}</span>
              <ArrowRight
                className="w-5 h-5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
