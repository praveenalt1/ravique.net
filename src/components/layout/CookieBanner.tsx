import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const KEY = 'ravique-cookie-consent';

export type ConsentChoice = 'accepted' | 'denied';

/** Call before loading any optional analytics. Returns true only after the visitor accepted. */
export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(KEY) === 'accepted';
  } catch {
    return false;
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      const dismissed = sessionStorage.getItem(KEY + '-closed');
      setVisible(!stored && !dismissed);
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* storage unavailable: choice applies to this page view only */
    }
    setVisible(false);
  };

  // Close hides the banner for this visit without recording a consent decision.
  const close = () => {
    try {
      sessionStorage.setItem(KEY + '-closed', '1');
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-white/10 bg-ink/95 p-5 text-white shadow-2xl backdrop-blur-xl sm:right-auto sm:max-w-md"
        >
          <button
            type="button"
            aria-label="Close cookie notice"
            onClick={close}
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="pr-8 font-display text-base font-bold">Your cookie choices</p>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            This site stores only what it needs to remember this choice. Optional analytics stay off
            unless you accept.
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => choose('accepted')} className="btn-primary !px-5 !py-2.5">
              Accept
            </button>
            <button type="button" onClick={() => choose('denied')} className="btn-ghost !px-5 !py-2.5">
              Deny
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
