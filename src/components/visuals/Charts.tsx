import { motion } from 'framer-motion';
import { useId } from 'react';

interface AreaChartProps {
  data: number[];
  className?: string;
  label?: string;
}

export function AreaChart({
  data,
  className = '',
  label = 'Request volume trend (demonstration data)'
}: AreaChartProps) {
  const id = useId().replace(/:/g, '');
  const w = 300;
  const h = 110;
  const pad = 8;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2)
  ]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${w} ${h} L0 ${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EA580C" stopOpacity="0.45" />
          <stop offset="1" stopColor="#EA580C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FDBA74" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="#fff" strokeOpacity="0.07" />
      ))}
      <path d={area} fill={`url(#f${id})`} />
      <motion.path
        d={line}
        fill="none"
        stroke={`url(#s${id})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 } as any}
        whileInView={{ pathLength: 1 } as any}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 ${className}`}
    >
      Demonstration data
    </span>
  );
}
