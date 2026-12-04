import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const ease = [0.16, 1, 0.3, 1] as const;

type DesktopNoticeOverlayProps = {
  /** Largura mínima em pixels considerada desktop (padrão: 768px) */
  minWidth?: number;
};

export default function DesktopNoticeOverlay({
  minWidth = 768
}: DesktopNoticeOverlayProps) {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsSmallScreen(window.innerWidth < minWidth);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, [minWidth]);

  const isVisible = isSmallScreen && !dismissed;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="desktop-notice-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="fixed inset-0 z-200 flex h-svh w-full flex-col items-center justify-center bg-paper/95 px-8 text-center text-ink backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.55, ease }}
            className="mx-auto flex max-w-sm flex-col items-center"
          >
            {/* Ícone minimalista de monitor/desktop */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-ink/5 text-ink">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
              </svg>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky">
              Experiência Visual
            </p>

            <h2
              id="desktop-notice-title"
              className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-ink"
            >
              Melhor no Desktop
            </h2>

            <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/75">
              Esta apresentação foi desenvolvida para desktop e ganha toda a sua
              escala, movimento e detalhes em telas maiores.
            </p>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-paper transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              Continuar mesmo assim
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
