import React, { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import { CHEST_APP_CONFIG } from '../config';

interface PlayerWinNotificationsProps {
  isSuppressed?: boolean;
}

interface NotificationItem {
  id: number;
  name: string;
  prize: string;
}

function pickRandomIndex(length: number, avoidIndex: number | null): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (avoidIndex !== null && next === avoidIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

export const PlayerWinNotifications: React.FC<PlayerWinNotificationsProps> = ({
  isSuppressed = false,
}) => {
  const [currentNotification, setCurrentNotification] = useState<NotificationItem | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const lastNameIndexRef = useRef<number | null>(null);
  const lastPrizeIndexRef = useRef<number | null>(null);
  const nextIdRef = useRef<number>(1);
  const showTimeoutRef = useRef<number | null>(null);
  const hideTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (showTimeoutRef.current !== null) {
        window.clearTimeout(showTimeoutRef.current);
        showTimeoutRef.current = null;
      }
      if (hideTimeoutRef.current !== null) {
        window.clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    };

    if (isSuppressed) {
      clearTimers();
      setIsVisible(false);
      return;
    }

    let isCancelled = false;

    const triggerNextNotification = () => {
      if (isCancelled) return;

      const names = CHEST_APP_CONFIG.NOTIFICATIONS.FIRST_NAMES;
      const prizes = CHEST_APP_CONFIG.NOTIFICATIONS.PRIZES;

      const nameIdx = pickRandomIndex(names.length, lastNameIndexRef.current);
      const prizeIdx = pickRandomIndex(prizes.length, lastPrizeIndexRef.current);

      lastNameIndexRef.current = nameIdx;
      lastPrizeIndexRef.current = prizeIdx;

      setCurrentNotification({
        id: nextIdRef.current++,
        name: names[nameIdx],
        prize: prizes[prizeIdx],
      });
      setIsVisible(true);

      hideTimeoutRef.current = window.setTimeout(() => {
        if (!isCancelled) {
          setIsVisible(false);
        }
      }, CHEST_APP_CONFIG.NOTIFICATIONS.VISIBLE_DURATION_MS);

      showTimeoutRef.current = window.setTimeout(
        triggerNextNotification,
        CHEST_APP_CONFIG.NOTIFICATIONS.INTERVAL_MS
      );
    };

    showTimeoutRef.current = window.setTimeout(
      triggerNextNotification,
      CHEST_APP_CONFIG.NOTIFICATIONS.INITIAL_DELAY_MS
    );

    return () => {
      isCancelled = true;
      clearTimers();
    };
  }, [isSuppressed]);

  if (!currentNotification || isSuppressed) return null;

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed top-12 sm:top-14 left-1/2 -translate-x-1/2 sm:left-auto sm:right-4 sm:translate-x-0 z-30 w-[calc(100%-1.5rem)] max-w-[335px] transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 -translate-y-2 scale-95'
      }`}
    >
      <div
        key={currentNotification.id}
        className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-[#1A2231]/95 backdrop-blur-md border border-[#F04E18]/65 shadow-[0_12px_30px_rgba(0,0,0,0.65),0_0_20px_rgba(240,78,24,0.28)]"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-b from-[#22D366] to-[#16B854] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(22,184,84,0.45)]">
          <Trophy className="w-4 h-4 text-white" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="text-[11px] sm:text-xs text-white/95 leading-snug">
            <strong className="font-display font-extrabold text-white">
              {currentNotification.name}
            </strong>{' '}
            ganhou{' '}
            <strong className="font-bold text-[#FFD76A]">
              {currentNotification.prize}
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
};
