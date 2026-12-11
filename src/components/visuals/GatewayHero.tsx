import { useId } from 'react';

const ys = [80, 190, 300, 410];
const providers = ['Hosted LLM', 'Vision model', 'Embeddings', 'Self-hosted model'];
const clients = ['Web app', 'Mobile app', 'Internal tool', 'Batch job'];
const HUB = { x: 300, y: 245 };

export function GatewayHero() {
  const uid = useId().replace(/:/g, '');
  const grad = `grad-${uid}`;
  const glow = `glow-${uid}`;

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <div
        aria-hidden="true"
        className="drift absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet/40 blur-[90px]"
      />
      <svg
        viewBox="0 0 600 500"
        className="float-slow relative w-full"
        role="img"
        aria-label="Diagram: multiple AI model providers connect through the Ravique gateway to API clients, with GPU infrastructure beneath."
      >
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5B3DF5" />
            <stop offset="1" stopColor="#D946A8" />
          </linearGradient>
          <radialGradient id={glow}>
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
        </defs>

        <text x="66" y="34" textAnchor="middle" fontSize="12" fill="#A1AAB8" fontFamily="DM Sans, sans-serif">
          Model providers
        </text>
        <text x="534" y="34" textAnchor="middle" fontSize="12" fill="#A1AAB8" fontFamily="DM Sans, sans-serif">
          API clients
        </text>

        {/* connections */}
        {ys.map((y, i) => (
          <g key={`l${i}`}>
            <path
              d={`M132 ${y} C 200 ${y}, 205 ${HUB.y}, 248 ${HUB.y}`}
              fill="none"
              stroke="#06B6D4"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              className="flow-line"
            />
            <circle r="3.5" fill="#22d3ee">
              <animateMotion
                dur={`${3 + i * 0.4}s`}
                repeatCount="indefinite"
                path={`M132 ${y} C 200 ${y}, 205 ${HUB.y}, 248 ${HUB.y}`}
              />
            </circle>
          </g>
        ))}
        {ys.map((y, i) => (
          <g key={`r${i}`}>
            <path
              d={`M352 ${HUB.y} C 395 ${HUB.y}, 400 ${y}, 468 ${y}`}
              fill="none"
              stroke="#D946A8"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              className="flow-line"
            />
            <circle r="3.5" fill="#f472b6">
              <animateMotion
                dur={`${3.4 + i * 0.35}s`}
                begin={`${i * 0.5}s`}
                repeatCount="indefinite"
                path={`M352 ${HUB.y} C 395 ${HUB.y}, 400 ${y}, 468 ${y}`}
              />
            </circle>
          </g>
        ))}

        {/* provider + client nodes */}
        {ys.map((y, i) => (
          <g key={`pn${i}`}>
            <rect x="0" y={y - 24} width="132" height="48" rx="14" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.14" />
            <circle cx="22" cy={y} r="5" fill="#22d3ee" />
            <text x="38" y={y + 4} fontSize="12" fill="#fff" fontFamily="DM Sans, sans-serif" fontWeight="500">
              {providers[i]}
            </text>
          </g>
        ))}
        {ys.map((y, i) => (
          <g key={`cn${i}`}>
            <rect x="468" y={y - 24} width="132" height="48" rx="14" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.14" />
            <circle cx="490" cy={y} r="5" fill="#f472b6" />
            <text x="506" y={y + 4} fontSize="12" fill="#fff" fontFamily="DM Sans, sans-serif" fontWeight="500">
              {clients[i]}
            </text>
          </g>
        ))}

        {/* gateway hub */}
        <circle cx={HUB.x} cy={HUB.y} r="92" fill={`url(#${glow})`} />
        <circle cx={HUB.x} cy={HUB.y} r="56" fill="none" stroke="#a78bfa" strokeOpacity="0.5" className="ring-pulse" />
        <circle cx={HUB.x} cy={HUB.y} r="56" fill="none" stroke="#a78bfa" strokeOpacity="0.4" className="ring-pulse" style={{ animationDelay: '1.6s' }} />
        <path
          d={`M${HUB.x} ${HUB.y - 54} l47 27 v54 l-47 27 l-47 -27 v-54 z`}
          fill="#0b1224"
          stroke={`url(#${grad})`}
          strokeWidth="2.5"
        />
        <path
          d={`M${HUB.x} ${HUB.y - 40} l35 20 v40 l-35 20 l-35 -20 v-40 z`}
          fill={`url(#${grad})`}
          fillOpacity="0.18"
        />
        <path
          d="M288 270 V222 h20 a15 15 0 0 1 0 30 H288 m20 0 L322 270"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={HUB.x} y="330" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Manrope, sans-serif">
          Ravique gateway
        </text>

        {/* GPU infrastructure */}
        <line x1={HUB.x} y1="338" x2={HUB.x} y2="388" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.5" className="flow-line" />
        <g transform="translate(250 392)">
          <rect width="100" height="62" rx="10" fill="#0b1224" stroke="#ffffff" strokeOpacity="0.2" />
          <rect x="22" y="14" width="56" height="34" rx="5" fill={`url(#${grad})`} fillOpacity="0.35" stroke="#a78bfa" strokeOpacity="0.8" />
          {[0, 1, 2, 3, 4].map((n) => (
            <g key={n}>
              <line x1={28 + n * 11} y1="6" x2={28 + n * 11} y2="14" stroke="#ffffff" strokeOpacity="0.4" />
              <line x1={28 + n * 11} y1="48" x2={28 + n * 11} y2="56" stroke="#ffffff" strokeOpacity="0.4" />
            </g>
          ))}
          <text x="50" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Manrope, sans-serif">
            GPU
          </text>
        </g>
        <text x="300" y="480" textAnchor="middle" fontSize="11" fill="#A1AAB8" fontFamily="DM Sans, sans-serif">
          GPU infrastructure (illustrative)
        </text>
      </svg>
    </div>
  );
}
