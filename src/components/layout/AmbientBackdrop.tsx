import { motion, useReducedMotion } from 'framer-motion';

/**
 * Lightweight, GPU-composited ambient backdrop tailored for Ravique's
 * AI Model API & Inference Gateway domain. Renders drifting warm aura orbs,
 * subtle routing paths with animated token packets, and floating node motifs.
 */
export function AmbientBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#fdfcfb]"
    >
      {/* Subtle architectural dot-matrix grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: 'radial-gradient(rgba(23, 17, 14, 0.09) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)'
        }}
      />

      {/* Drifting warm amber / burnt-orange atmospheric orbs */}
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, 48, -24, 0],
                y: [0, -36, 28, 0],
                scale: [1, 1.08, 0.96, 1]
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-[14%] h-[420px] w-[420px] rounded-full bg-orange-400/[0.11] blur-[110px]"
      />
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, -52, 26, 0],
                y: [0, 40, -30, 0],
                scale: [1, 0.94, 1.08, 1]
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-[48%] h-[460px] w-[460px] rounded-full bg-amber-400/[0.11] blur-[120px]"
      />
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, 32, -32, 0],
                y: [0, -24, 24, 0]
              }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[6%] left-[25%] h-[360px] w-[360px] rounded-full bg-orange-500/[0.08] blur-[110px]"
      />

      {/* Animated AI Inference Routing Paths & Moving Token Packets */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.42]"
      >
        <defs>
          <linearGradient id="ambient-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0" />
            <stop offset="50%" stopColor="#ea580c" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Upper inference flow curve */}
        <path
          id="route-top"
          d="M -80 190 C 260 110, 580 310, 920 190 S 1320 260, 1520 160"
          fill="none"
          stroke="url(#ambient-route-grad)"
          strokeWidth="1.25"
          strokeDasharray="6 10"
          className={reduce ? '' : 'flow-line'}
        />
        {/* Mid gateway flow curve */}
        <path
          id="route-mid"
          d="M -60 510 C 310 430, 520 620, 880 480 S 1260 570, 1510 460"
          fill="none"
          stroke="url(#ambient-route-grad)"
          strokeWidth="1.25"
          strokeDasharray="4 12"
          className={reduce ? '' : 'flow-line'}
        />
        {/* Lower telemetry curve */}
        <path
          id="route-low"
          d="M -80 780 C 280 710, 640 860, 980 740 S 1320 810, 1520 710"
          fill="none"
          stroke="url(#ambient-route-grad)"
          strokeWidth="1.2"
          strokeDasharray="5 11"
          className={reduce ? '' : 'flow-line'}
        />

        {/* Travelling AI Request / Token Packets along the routes */}
        {!reduce && (
          <>
            <circle r="3.5" fill="#ea580c" fillOpacity="0.55">
              <animateMotion dur="14s" repeatCount="indefinite" path="M -80 190 C 260 110, 580 310, 920 190 S 1320 260, 1520 160" />
            </circle>
            <circle r="2.5" fill="#fb923c" fillOpacity="0.65">
              <animateMotion dur="18s" begin="4s" repeatCount="indefinite" path="M -60 510 C 310 430, 520 620, 880 480 S 1260 570, 1510 460" />
            </circle>
            <circle r="3" fill="#c2410c" fillOpacity="0.5">
              <animateMotion dur="16s" begin="2s" repeatCount="indefinite" path="M -80 780 C 280 710, 640 860, 980 740 S 1320 810, 1520 710" />
            </circle>
          </>
        )}
      </svg>

      {/* Floating Minimalist AI Gateway Node Motifs along outer edges */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute left-8 top-[28%] h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/15 bg-white/70 shadow-sm backdrop-blur-sm"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-orange-500/50" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 2 20 7v10l-8 5-8-5V7z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute right-10 top-[36%] h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/15 bg-white/70 shadow-sm backdrop-blur-sm"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-orange-600/45" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="4" width="6" height="6" rx="1.5" />
          <rect x="14" y="14" width="6" height="6" rx="1.5" />
          <path d="M10 7h4a3 3 0 0 1 3 3v4" />
        </svg>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute left-10 bottom-[18%] h-11 w-11 items-center justify-center rounded-full border border-orange-500/20 bg-white/70 shadow-sm backdrop-blur-sm"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-orange-500/50" fill="currentColor">
          <circle cx="7" cy="7" r="1.5" />
          <circle cx="12" cy="7" r="1.5" />
          <circle cx="17" cy="7" r="1.5" />
          <circle cx="7" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="17" cy="12" r="1.5" />
          <circle cx="7" cy="17" r="1.5" />
          <circle cx="12" cy="17" r="1.5" />
          <circle cx="17" cy="17" r="1.5" />
        </svg>
      </motion.div>
    </div>
  );
}
