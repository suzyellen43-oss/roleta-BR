import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw } from 'lucide-react';
import { AmbientGlow } from './components/AmbientGlow';
import { BrandLogoSlot } from './components/BrandLogoSlot';
import { KeysStatusPanel } from './components/KeysStatusPanel';
import { TreasureChestCard } from './components/TreasureChestCard';
import { CompletionModal } from './components/CompletionModal';
import { PlayerWinNotifications } from './components/PlayerWinNotifications';
import { ChestVisualState } from './components/TreasureChestSvg';
import { CHEST_APP_CONFIG } from './config';

interface LockedPopupState {
  completed: boolean;
  openedChestIds: number[];
}

function loadLockedPopupState(): LockedPopupState {
  try {
    localStorage.removeItem('chest_experience_state_v1');
    const raw = localStorage.getItem(CHEST_APP_CONFIG.STORAGE_KEY);
    if (!raw) return { completed: false, openedChestIds: [] };

    const parsed = JSON.parse(raw) as Partial<LockedPopupState>;
    if (!parsed.completed) return { completed: false, openedChestIds: [] };

    const validIds = Array.isArray(parsed.openedChestIds)
      ? parsed.openedChestIds
          .filter(
            (id): id is number =>
              typeof id === 'number' &&
              Number.isInteger(id) &&
              id >= 1 &&
              id <= CHEST_APP_CONFIG.TOTAL_CHESTS
          )
          .slice(0, CHEST_APP_CONFIG.TOTAL_KEYS)
      : [1, 2, 3];

    return {
      completed: true,
      openedChestIds: validIds.length >= CHEST_APP_CONFIG.TOTAL_KEYS ? validIds : [1, 2, 3],
    };
  } catch {
    return { completed: false, openedChestIds: [] };
  }
}

export default function App() {
  const [openedChestIds, setOpenedChestIds] = useState<number[]>(
    () => loadLockedPopupState().openedChestIds
  );
  const [animatingChestId, setAnimatingChestId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(
    () => loadLockedPopupState().completed
  );

  const animationTimeoutRef = useRef<number | null>(null);
  const modalTimeoutRef = useRef<number | null>(null);
  const isLockedRef = useRef<boolean>(false);

  const keysRemaining = Math.max(0, CHEST_APP_CONFIG.TOTAL_KEYS - openedChestIds.length);

  // Limpar timeouts pendentes ao desmontar
  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current !== null) {
        window.clearTimeout(animationTimeoutRef.current);
      }
      if (modalTimeoutRef.current !== null) {
        window.clearTimeout(modalTimeoutRef.current);
      }
    };
  }, []);

  const handleSelectChest = useCallback(
    (chestNumber: number) => {
      // Bloqueio estrito contra cliques simultâneos ou consumo duplicado
      if (isLockedRef.current || animatingChestId !== null) return;
      if (openedChestIds.length >= CHEST_APP_CONFIG.TOTAL_KEYS) return;
      if (openedChestIds.includes(chestNumber)) return;

      isLockedRef.current = true;
      setAnimatingChestId(chestNumber);

      const nextOpened = [...openedChestIds, chestNumber];
      setOpenedChestIds(nextOpened);

      const isThirdAttempt = nextOpened.length >= CHEST_APP_CONFIG.TOTAL_KEYS;

      animationTimeoutRef.current = window.setTimeout(() => {
        setAnimatingChestId(null);
        isLockedRef.current = false;

        if (isThirdAttempt) {
          modalTimeoutRef.current = window.setTimeout(() => {
            try {
              const payload: LockedPopupState = {
                completed: true,
                openedChestIds: nextOpened,
              };
              localStorage.setItem(CHEST_APP_CONFIG.STORAGE_KEY, JSON.stringify(payload));
            } catch {
              // Ignorar se localStorage estiver indisponível
            }
            setIsModalOpen(true);
          }, CHEST_APP_CONFIG.MODAL_REVEAL_DELAY_MS);
        }
      }, CHEST_APP_CONFIG.CHEST_OPEN_ANIMATION_MS);
    },
    [animatingChestId, openedChestIds]
  );

  const handleResetExperience = useCallback(() => {
    if (animationTimeoutRef.current !== null) {
      window.clearTimeout(animationTimeoutRef.current);
      animationTimeoutRef.current = null;
    }
    if (modalTimeoutRef.current !== null) {
      window.clearTimeout(modalTimeoutRef.current);
      modalTimeoutRef.current = null;
    }
    isLockedRef.current = false;
    setAnimatingChestId(null);
    setOpenedChestIds([]);
    setIsModalOpen(false);
    try {
      localStorage.removeItem(CHEST_APP_CONFIG.STORAGE_KEY);
    } catch {
      // Ignorar
    }
  }, []);

  const getChestVisualState = (chestNumber: number): ChestVisualState => {
    if (animatingChestId === chestNumber) return 'opening';
    if (openedChestIds.includes(chestNumber)) return 'opened';
    return 'closed';
  };

  const getChestOpenOrder = (chestNumber: number): number | null => {
    const index = openedChestIds.indexOf(chestNumber);
    return index >= 0 ? index + 1 : null;
  };

  const getStatusMessage = (): string => {
    const openedCount = openedChestIds.length;
    if (openedCount === 0) return CHEST_APP_CONFIG.PAGE_TEXTS.STATUS_INITIAL;
    if (openedCount === 1) return CHEST_APP_CONFIG.PAGE_TEXTS.STATUS_AFTER_FIRST;
    if (openedCount === 2) return CHEST_APP_CONFIG.PAGE_TEXTS.STATUS_AFTER_SECOND;
    return CHEST_APP_CONFIG.PAGE_TEXTS.STATUS_COMPLETED;
  };

  const chestNumbers = Array.from(
    { length: CHEST_APP_CONFIG.TOTAL_CHESTS },
    (_, index) => index + 1
  );

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#12161E] text-white flex flex-col overflow-x-hidden">
      {/* Iluminação ambiente e partículas sutis */}
      <AmbientGlow />

      {/* Barra superior laranja vibrante estilo MaxBet */}
      <div className="relative z-20 w-full bg-gradient-to-r from-[#E6490E] via-[#F04E18] to-[#FF6624] border-b border-white/20 shadow-[0_8px_26px_rgba(240,78,24,0.42)]">
        <div className="max-w-2xl mx-auto px-4 py-2 flex items-center justify-end">
          <span className="px-2.5 py-0.5 rounded-md bg-black/25 border border-white/20 font-display font-bold text-[10px] sm:text-xs tracking-[0.1em] text-[#FFF3BF] uppercase">
            {keysRemaining} {keysRemaining === 1 ? 'CHAVE' : 'CHAVES'}
          </span>
        </div>
      </div>

      {/* Notificações aleatórias de jogadores premiados (a cada 3 a 8 segundos) */}
      <PlayerWinNotifications isSuppressed={isModalOpen} />

      <main className="relative z-10 flex-1 w-full max-w-2xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex flex-col items-center justify-center text-center animate-page-enter">
        {/* Banner Hero iluminado estilo arena laranja/ouro/verde MaxBet */}
        <section
          aria-label="Apresentação e chaves"
          className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#3D1A0B] via-[#1C2331] to-[#15281F] border border-[#F04E18]/60 shadow-[0_20px_48px_-14px_rgba(240,78,24,0.38)] px-4 py-4 sm:px-6 sm:py-6 mb-4 sm:mb-5"
        >
          {/* Feixes luminosos internos no banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[420px] h-40 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 132, 48, 0.36) 0%, rgba(255, 215, 106, 0.16) 50%, transparent 78%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Logomarca enviada pelo usuário */}
            <BrandLogoSlot />

            {/* Título e subtítulo */}
            <header className="space-y-1 sm:space-y-1.5 mb-3.5 sm:mb-4">
              <h1 className="font-display font-extrabold text-[1.75rem] leading-[1.08] sm:text-4xl md:text-[2.5rem] tracking-tight text-white uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                {CHEST_APP_CONFIG.PAGE_TEXTS.TITLE}
              </h1>
              <p className="text-xs sm:text-base text-white/85 max-w-md mx-auto leading-relaxed [text-wrap:balance]">
                {CHEST_APP_CONFIG.PAGE_TEXTS.SUBTITLE}
              </p>
            </header>

            {/* Indicador e 3 chaves douradas */}
            <div className="w-full">
              <KeysStatusPanel keysRemaining={keysRemaining} />
            </div>
          </div>
        </section>

        {/* Grade de 6 baús: 3 colunas x 2 linhas inclusive no celular */}
        <section
          aria-label="Baús interativos"
          className="w-full grid grid-cols-3 gap-2.5 sm:gap-4"
        >
          {chestNumbers.map((chestNumber) => (
            <TreasureChestCard
              key={chestNumber}
              chestNumber={chestNumber}
              state={getChestVisualState(chestNumber)}
              openOrder={getChestOpenOrder(chestNumber)}
              isLocked={animatingChestId !== null || keysRemaining <= 0}
              onSelect={handleSelectChest}
            />
          ))}
        </section>

        {/* Feedback discreto de progresso entre tentativas */}
        <div className="mt-4 sm:mt-5 min-h-[28px] flex flex-col items-center gap-2.5">
          <p
            aria-live="polite"
            className={`text-xs sm:text-sm font-semibold transition-colors duration-200 ${
              openedChestIds.length > 0 ? 'text-[#FFD76A]' : 'text-white/80'
            }`}
          >
            {getStatusMessage()}
          </p>
        </div>

        {/* Aviso de experiência demonstrativa com resultado predefinido */}
        <footer className="mt-4 sm:mt-5 pt-3.5 border-t border-white/10 w-full flex flex-col items-center gap-2">
          <p className="text-[11px] sm:text-xs text-white/60 leading-relaxed max-w-md [text-wrap:balance]">
            {CHEST_APP_CONFIG.PAGE_TEXTS.DEMO_NOTICE}
          </p>

          {openedChestIds.length > 0 && (
            <button
              type="button"
              onClick={handleResetExperience}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/55 hover:text-white/90 transition-colors cursor-pointer py-1 px-2"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{CHEST_APP_CONFIG.PAGE_TEXTS.RESET_LABEL}</span>
            </button>
          )}
        </footer>
      </main>

      {/* Pop-up de conclusão após 3ª tentativa (sem botão de fechar) */}
      <CompletionModal isOpen={isModalOpen} />
    </div>
  );
}
