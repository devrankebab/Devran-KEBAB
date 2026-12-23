import React, {
  useEffect,
  useId,
  useRef,
  type ReactNode
} from 'react';

import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

// ==========================================
// DEVRAN KEBAB - FENÊTRE ADAPTATIVE
// ==========================================

type ResponsiveModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  size?: 'default' | 'large';
};

export default function ResponsiveModal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  children,
  size = 'default'
}: ResponsiveModalProps) {

  const titleId = useId();
  const subtitleId = useId();

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // ==========================================
  // ACCESSIBILITÉ ET BLOCAGE DU DÉFILEMENT
  // ==========================================

  useEffect(() => {

    if (!isOpen) return;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({
        preventScroll: true
      });
    });

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) {
        return;
      }

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(element =>
        element.getClientRects().length > 0
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        event.preventDefault();
        return;
      }

      if (!modalRef.current.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }

    };

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {

      window.cancelAnimationFrame(frame);

      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        'keydown',
        handleKeyDown
      );

      if (previousFocus?.isConnected) {
        previousFocus.focus({
          preventScroll: true
        });
      }

    };

  }, [isOpen]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(

    <AnimatePresence>

      {isOpen && (

        <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-6">

          {/* ARRIÈRE-PLAN */}

          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2
            }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* FENÊTRE */}

          <motion.div

            ref={modalRef}

            role="dialog"

            aria-modal="true"

            aria-labelledby={titleId}

            aria-describedby={
              subtitle ? subtitleId : undefined
            }

            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 50
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 50
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: 'easeOut'
            }}

            className={`
              relative
              flex
              w-full
              max-h-[90dvh]
              flex-col
              overflow-hidden
              rounded-t-3xl
              bg-white
              text-brand-black
              shadow-2xl
              sm:rounded-3xl
              ${
                size === 'large'
                  ? 'sm:max-w-5xl'
                  : 'sm:max-w-2xl'
              }
            `}

          >

            {/* INDICATEUR MOBILE */}

            <div className="flex justify-center pt-3 sm:hidden">

              <div className="h-1 w-10 rounded-full bg-gray-300" />

            </div>

            {/* EN-TÊTE */}

            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-5 py-5 sm:px-7">

              <div className="flex min-w-0 items-center gap-3">

                {icon && (

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-brand-red">

                    {icon}

                  </div>

                )}

                <div className="min-w-0">

                  <h2
                    id={titleId}
                    className="text-xl font-bold sm:text-2xl"
                  >

                    {title}

                  </h2>

                  {subtitle && (

                    <p
                      id={subtitleId}
                      className="mt-1 text-sm text-gray-500"
                    >

                      {subtitle}

                    </p>

                  )}

                </div>

              </div>

              <button

                ref={closeButtonRef}

                type="button"

                onClick={onClose}

                aria-label="Fermer la fenêtre"

                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"

              >

                <X size={21} />

              </button>

            </header>

            {/* CONTENU */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-7 sm:py-7">

              {children}

            </div>

          </motion.div>

        </div>

      )}

    </AnimatePresence>,

    document.body

  );

}
