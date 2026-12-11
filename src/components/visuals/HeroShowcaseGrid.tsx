import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Zap, Cpu, Activity, Database } from 'lucide-react';
import { useId } from 'react';

/**
 * 5-column Showcase Grid mirroring the user's reference hero layout:
 * - Card 1: Tabbed top-left notch (Model Registry)
 * - Card 2: Tabbed top-left notch (Intelligent Routing)
 * - Card 3: Featured Center Card with overlapping glowing CTA button (Inference Gateway Oracle)
 * - Card 4: Tabbed top-right notch (NVIDIA GPU Acceleration)
 * - Card 5: Stacked double cards (Top: Security & Keys, Bottom: Live Telemetry)
 */

// SVG Card Frame with Left-Side Folder Tab
function TabLeftFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`relative h-[380px] sm:h-[420px] lg:h-[460px] w-full group overflow-hidden ${className}`}>
      {/* SVG Container with Custom Clip Path */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 420" preserveAspectRatio="none">
        <defs>
          <clipPath id={`clip-l-${uid}`}>
            {/* Folder tab top left: rises up to y=0 on left, steps down smoothly to y=26 */}
            <path d="M 0,20 Q 0,0 20,0 L 95,0 Q 106,0 110,8 L 118,20 Q 122,26 132,26 L 180,26 Q 200,26 200,46 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z" />
          </clipPath>
          <linearGradient id={`bg-l-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#180e38" />
            <stop offset="40%" stopColor="#0f0b24" />
            <stop offset="100%" stopColor="#080d18" />
          </linearGradient>
          <linearGradient id={`border-l-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5B3DF5" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#D946A8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Fill Background */}
        <path
          d="M 0,20 Q 0,0 20,0 L 95,0 Q 106,0 110,8 L 118,20 Q 122,26 132,26 L 180,26 Q 200,26 200,46 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z"
          fill={`url(#bg-l-${uid})`}
        />
        {/* Stroke Border */}
        <path
          d="M 0,20 Q 0,0 20,0 L 95,0 Q 106,0 110,8 L 118,20 Q 122,26 132,26 L 180,26 Q 200,26 200,46 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z"
          fill="none"
          stroke={`url(#border-l-${uid})`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Content strictly clipped inside the tab path */}
      <div
        className="relative z-10 h-full w-full p-4 flex flex-col justify-between"
        style={{ clipPath: `url(#clip-l-${uid})` }}
      >
        {children}
      </div>
    </div>
  );
}

// SVG Card Frame with Right-Side Folder Tab
function TabRightFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`relative h-[380px] sm:h-[420px] lg:h-[460px] w-full group overflow-hidden ${className}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 420" preserveAspectRatio="none">
        <defs>
          <clipPath id={`clip-r-${uid}`}>
            {/* Folder tab top right: y=26 on left, steps up to y=0 on right */}
            <path d="M 0,46 Q 0,26 20,26 L 68,26 Q 78,26 82,20 L 90,8 Q 94,0 105,0 L 180,0 Q 200,0 200,20 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z" />
          </clipPath>
          <linearGradient id={`bg-r-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#180e38" />
            <stop offset="40%" stopColor="#0f0b24" />
            <stop offset="100%" stopColor="#080d18" />
          </linearGradient>
          <linearGradient id={`border-r-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#5B3DF5" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D946A8" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path
          d="M 0,46 Q 0,26 20,26 L 68,26 Q 78,26 82,20 L 90,8 Q 94,0 105,0 L 180,0 Q 200,0 200,20 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z"
          fill={`url(#bg-r-${uid})`}
        />
        <path
          d="M 0,46 Q 0,26 20,26 L 68,26 Q 78,26 82,20 L 90,8 Q 94,0 105,0 L 180,0 Q 200,0 200,20 L 200,400 Q 200,420 180,420 L 20,420 Q 0,420 0,400 Z"
          fill="none"
          stroke={`url(#border-r-${uid})`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        className="relative z-10 h-full w-full p-4 flex flex-col justify-between"
        style={{ clipPath: `url(#clip-r-${uid})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function HeroShowcaseGrid({ onExploreClick }: { onExploreClick: () => void }) {
  return (
    <div className="relative mt-8 sm:mt-12 w-full">
      {/* Background Atmosphere Halo matching brand colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-72 rounded-full bg-gradient-to-r from-brand-violet/25 via-brand-pink/25 to-brand-cyan/20 blur-[100px]"
      />

      {/* 5-Column Responsive Grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 items-end">
        {/* ============================================================== */}
        {/* CARD 1: Model Registry (Notched Top-Left)                      */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full"
        >
          <TabLeftFrame>
            {/* Top Header Badge inside the tab */}
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet/30 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white border border-brand-violet/40">
                <Database className="h-3 w-3 text-brand-pink" />
                Registry
              </span>
            </div>

            {/* Futuristic Visual: Dark Cyber Visor Figure */}
            <div className="relative my-auto flex flex-col items-center justify-center">
              <svg viewBox="0 0 160 210" className="w-36 h-48 drop-shadow-2xl" aria-hidden="true">
                <defs>
                  <radialGradient id="card1Glow" cx="50%" cy="40%" r="50%">
                    <stop offset="0%" stopColor="#D946A8" stopOpacity="0.8" />
                    <stop offset="60%" stopColor="#5B3DF5" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="80" cy="80" r="65" fill="url(#card1Glow)" />
                {/* Cyber Figure Silhouette */}
                <path d="M40 210 Q 40 150 65 140 Q 60 110 60 85 Q 60 40 80 40 Q 100 40 100 85 Q 100 110 95 140 Q 120 150 120 210 Z" fill="#090d1a" stroke="#5B3DF5" strokeWidth="1.5" />
                {/* Robotic Neck & Shoulders drape */}
                <path d="M48 160 L60 140 L100 140 L112 160 L120 210 L40 210 Z" fill="#0d1424" />
                {/* Neon Visor with floating red/pink data dots */}
                <rect x="52" y="70" width="56" height="24" rx="4" fill="#050811" stroke="#D946A8" strokeWidth="2" />
                <rect x="56" y="74" width="48" height="16" rx="2" fill="#D946A8" fillOpacity="0.25" />
                <circle cx="68" cy="82" r="3" fill="#ff4d8d" className="animate-ping" />
                <circle cx="80" cy="80" r="2.5" fill="#22d3ee" />
                <circle cx="92" cy="83" r="3.5" fill="#D946A8" />
                {/* Neural connecting wires */}
                <path d="M60 94 Q 70 120 75 140" stroke="#5B3DF5" strokeWidth="1.2" strokeDasharray="3 3" />
                <path d="M100 94 Q 90 120 85 140" stroke="#D946A8" strokeWidth="1.2" strokeDasharray="3 3" />
              </svg>

              {/* Live Status Pill */}
              <div className="mt-2 w-full rounded-xl bg-white/[0.04] p-2.5 backdrop-blur-md border border-white/10 text-center">
                <div className="text-[11px] font-bold tracking-tight text-white flex items-center justify-between">
                  <span>LLM Gateway</span>
                  <span className="text-emerald-400 font-mono text-[10px]">18ms</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-mist">
                  <span>Endpoints Active</span>
                  <span className="text-white font-semibold">24 / 24</span>
                </div>
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="border-t border-white/10 pt-2 text-[11px] text-mist font-medium">
              Multi-model registry & API virtualization
            </div>
          </TabLeftFrame>
        </motion.div>

        {/* ============================================================== */}
        {/* CARD 2: Intelligent Routing (Notched Top-Left)                 */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full"
        >
          <TabLeftFrame>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 border border-brand-cyan/30">
                <Zap className="h-3 w-3 text-cyan-400" />
                Routing
              </span>
            </div>

            {/* Futuristic Visual: Cyber Profile with Glowing Cyan Visor */}
            <div className="relative my-auto flex flex-col items-center justify-center">
              <svg viewBox="0 0 160 210" className="w-36 h-48 drop-shadow-2xl" aria-hidden="true">
                <defs>
                  <radialGradient id="card2Glow" cx="40%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.7" />
                    <stop offset="60%" stopColor="#5B3DF5" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="75" cy="90" r="70" fill="url(#card2Glow)" />
                {/* Side profile figure */}
                <path d="M30 210 Q 40 160 60 145 Q 55 110 55 80 Q 55 45 80 40 Q 110 40 115 80 Q 115 115 105 145 Q 130 160 140 210 Z" fill="#090f1f" stroke="#22D3EE" strokeWidth="1.5" />
                {/* Flowing Cyber Hair & Torso */}
                <path d="M45 75 Q 30 120 40 190 Q 60 210 110 210 Q 120 180 110 145 Z" fill="#0d1830" opacity="0.8" />
                {/* Horizontal Neon Visor Band with cyan sweep */}
                <polygon points="65,70 120,64 125,82 68,90" fill="#081426" stroke="#22D3EE" strokeWidth="2" />
                <polygon points="68,73 118,68 122,80 71,87" fill="#22D3EE" fillOpacity="0.65" />
                <line x1="72" y1="78" x2="116" y2="73" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                {/* Audio/Data Spectrum waveform over chest */}
                <path d="M60 160 L68 150 L76 168 L84 145 L92 165 L100 155 L108 162" fill="none" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" />
              </svg>

              <div className="mt-2 w-full rounded-xl bg-white/[0.04] p-2.5 backdrop-blur-md border border-white/10 text-center">
                <div className="text-[11px] font-bold tracking-tight text-white flex items-center justify-between">
                  <span>Dynamic Balancer</span>
                  <span className="text-cyan-400 font-mono text-[10px]">Auto-Failover</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-mist">
                  <span>Traffic Split</span>
                  <span className="text-white font-semibold">99.98% OK</span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-2 text-[11px] text-mist font-medium">
              Zero-latency fallback & load balancing
            </div>
          </TabLeftFrame>
        </motion.div>

        {/* ============================================================== */}
        {/* CARD 3 (CENTER): FEATURED INFERENCE ORACLE + CTA BUTTON        */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative w-full z-20"
        >
          {/* Featured Card Wrapper: Slightly taller + Vibrant Glowing Border */}
          <div className="relative h-[410px] sm:h-[450px] lg:h-[495px] w-full rounded-3xl border-2 border-brand-pink/60 bg-gradient-to-b from-[#24114d] via-[#140b2e] to-[#080d18] p-4 flex flex-col justify-between shadow-[0_0_40px_rgba(217,70,168,0.35)] overflow-visible">
            {/* Ambient Background Aura */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-pink/20 via-transparent to-brand-violet/30 pointer-events-none" />

            {/* Top Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-violet to-brand-pink px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-glow">
                <Cpu className="h-3.5 w-3.5 text-white" />
                Gateway Core
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-pink" />
              </span>
            </div>

            {/* Iconic Centerpiece Visual: Forward-Facing Cyber Oracle with glowing horizontal slit visor */}
            <div className="relative my-auto flex flex-col items-center justify-center">
              <svg viewBox="0 0 180 230" className="w-44 h-56 drop-shadow-[0_10px_25px_rgba(217,70,168,0.5)]" aria-hidden="true">
                <defs>
                  <radialGradient id="centerCoreGlow" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stopColor="#ff2e93" stopOpacity="0.8" />
                    <stop offset="45%" stopColor="#7928ca" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#080d18" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="visorStripe" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FF416C" />
                    <stop offset="50%" stopColor="#FFAA00" />
                    <stop offset="100%" stopColor="#FF416C" />
                  </linearGradient>
                </defs>
                {/* Intense Background Halo */}
                <circle cx="90" cy="95" r="80" fill="url(#centerCoreGlow)" />
                {/* Cybernetic Torso & Neck */}
                <path d="M35 230 Q 50 170 70 150 Q 65 120 65 85 Q 65 35 90 35 Q 115 35 115 85 Q 115 120 110 150 Q 130 170 145 230 Z" fill="#0a0f21" stroke="#D946A8" strokeWidth="2" />
                {/* Futuristic Cyber Slit Visor (Horizontal LED Array) */}
                <rect x="52" y="75" width="76" height="30" rx="8" fill="#04060d" stroke="#FFAA00" strokeWidth="2.5" />
                {/* Glowing LED grill bars */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect
                    key={i}
                    x="58"
                    y={80 + i * 5}
                    width="64"
                    height="2.5"
                    rx="1"
                    fill="url(#visorStripe)"
                  />
                ))}
                {/* Neon Neck Ring */}
                <ellipse cx="90" cy="148" rx="22" ry="6" fill="none" stroke="#22d3ee" strokeWidth="2" />
                {/* Core Power Emblem on chest */}
                <polygon points="90,165 102,185 78,185" fill="#5B3DF5" stroke="#D946A8" strokeWidth="1.5" />
                <circle cx="90" cy="178" r="3" fill="#fff" className="animate-pulse" />
              </svg>

              <div className="w-full rounded-2xl bg-black/40 p-2.5 backdrop-blur-md border border-white/15 text-center mt-1">
                <p className="text-xs font-bold text-white tracking-wide">Unified Inference Engine</p>
                <p className="text-[10px] text-brand-pink/90 font-mono mt-0.5">High-Throughput Gateway Proxy</p>
              </div>
            </div>

            {/* Overlapping Pill Button at Bottom (Mirroring DISCOVER MORE ↗ in image) */}
            <div className="relative -bottom-8 flex justify-center z-30 pb-2">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_28px_rgba(217,70,168,0.7)] transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95 border border-white/25"
              >
                <span>Discover More</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* CARD 4: GPU Acceleration (Notched Top-Right)                  */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full"
        >
          <TabRightFrame>
            <div className="pt-1 flex justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/30">
                <Cpu className="h-3 w-3 text-amber-400" />
                NVIDIA Stack
              </span>
            </div>

            {/* Futuristic Visual: Sleek Cyber Helmet with Amber/Gold Visor */}
            <div className="relative my-auto flex flex-col items-center justify-center">
              <svg viewBox="0 0 160 210" className="w-36 h-48 drop-shadow-2xl" aria-hidden="true">
                <defs>
                  <radialGradient id="card4Glow" cx="60%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.75" />
                    <stop offset="60%" stopColor="#D946A8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="85" cy="90" r="70" fill="url(#card4Glow)" />
                {/* Profile helmet silhouette */}
                <path d="M45 210 Q 55 160 70 145 Q 65 110 65 80 Q 65 42 90 40 Q 120 40 125 80 Q 125 115 115 145 Q 135 160 145 210 Z" fill="#0a101f" stroke="#F59E0B" strokeWidth="1.5" />
                {/* Futuristic High-Tech White Headgear */}
                <path d="M68 60 Q 85 45 115 55 Q 130 75 125 105 L105 100 Q 100 70 75 75 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
                {/* Sleek Golden/Orange Visor Shield */}
                <polygon points="60,78 108,70 102,96 55,94" fill="#F59E0B" fillOpacity="0.8" stroke="#FDE68A" strokeWidth="2" />
                <line x1="62" y1="84" x2="102" y2="78" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                {/* High tech collar */}
                <path d="M60 155 Q 85 140 120 150 L125 180 Q 85 170 55 175 Z" fill="#1e293b" stroke="#334155" strokeWidth="1.2" />
              </svg>

              <div className="mt-2 w-full rounded-xl bg-white/[0.04] p-2.5 backdrop-blur-md border border-white/10 text-center">
                <div className="text-[11px] font-bold tracking-tight text-white flex items-center justify-between">
                  <span>TensorRT-LLM</span>
                  <span className="text-amber-400 font-mono text-[10px]">H100 SXM</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-mist">
                  <span>Memory Bandwidth</span>
                  <span className="text-white font-semibold">3.2 TB/s</span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-2 text-[11px] text-mist font-medium">
              GPU acceleration & Triton runtime
            </div>
          </TabRightFrame>
        </motion.div>

        {/* ============================================================== */}
        {/* CARD 5: DOUBLE STACK (Top: Key Vault, Bottom: Telemetry)       */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col justify-between h-[380px] sm:h-[420px] lg:h-[460px] gap-3.5"
        >
          {/* Top Card: Security & Policy (David Bust with Neon Glasses) */}
          <div className="relative h-[60%] w-full rounded-2xl border border-white/15 bg-gradient-to-b from-[#1c123d] via-[#100d29] to-[#080d18] p-3.5 flex flex-col justify-between overflow-hidden group shadow-lg">
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-purple-300 border border-purple-500/30">
                <ShieldCheck className="h-3 w-3 text-purple-400" />
                Security
              </span>
              <span className="text-[10px] font-mono text-mist">AES-256</span>
            </div>

            {/* Classical Bust with Neon Violet/Pink Visor (Homage to the uploaded image) */}
            <div className="relative my-auto flex items-center justify-center">
              <svg viewBox="0 0 140 130" className="w-28 h-28 drop-shadow-xl" aria-hidden="true">
                <defs>
                  <radialGradient id="bustGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D946A8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#5B3DF5" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="70" cy="65" r="50" fill="url(#bustGlow)" />
                {/* Classical Statue Head Silhouette looking up */}
                <path d="M40 130 Q 40 85 60 70 Q 55 45 65 30 Q 80 15 100 25 Q 115 40 105 70 Q 115 85 110 130 Z" fill="#11192e" stroke="#5B3DF5" strokeWidth="1.2" />
                {/* Statue Classical Curls Hair */}
                <circle cx="70" cy="25" r="10" fill="#1e293b" />
                <circle cx="85" cy="20" r="11" fill="#1e293b" />
                <circle cx="100" cy="28" r="10" fill="#1e293b" />
                <circle cx="60" cy="35" r="9" fill="#1e293b" />
                {/* Neon Magenta Glasses / Cyber Goggles looking upward */}
                <rect x="68" y="42" width="40" height="15" rx="3" transform="rotate(-15 68 42)" fill="#D946A8" stroke="#fff" strokeWidth="1.5" />
                <circle cx="78" cy="46" r="3.5" fill="#22d3ee" />
                <circle cx="94" cy="42" r="3.5" fill="#22d3ee" />
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] text-white/80 border-t border-white/10 pt-1.5">
              <span>Token Vault & RBAC</span>
              <span className="text-emerald-400 font-semibold font-mono">ENCRYPTED</span>
            </div>
          </div>

          {/* Bottom Card: Live Telemetry & Metrics (Golden Visor Figurine) */}
          <div className="relative h-[38%] w-full rounded-2xl border border-white/15 bg-gradient-to-r from-[#170e2e] to-[#0d1629] p-3 flex items-center justify-between overflow-hidden group shadow-md">
            <div className="flex flex-col justify-center">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <Activity className="h-3 w-3 text-amber-400" />
                Usage Metrics
              </span>
              <div className="mt-1 font-display text-base font-extrabold text-white">99.99%</div>
              <span className="text-[10px] text-mist">500M+ Monthly Tokens</span>
            </div>

            {/* Mini Cyber Visor Icon */}
            <div className="relative h-12 w-12 rounded-xl border border-amber-400/30 bg-amber-400/10 grid place-items-center">
              <svg viewBox="0 0 50 50" className="h-8 w-8" aria-hidden="true">
                <circle cx="25" cy="25" r="16" fill="#080d18" stroke="#F59E0B" strokeWidth="1.5" />
                <rect x="15" y="21" width="20" height="8" rx="2" fill="#F59E0B" />
                <line x1="17" y1="25" x2="33" y2="25" stroke="#fff" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
