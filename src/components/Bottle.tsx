import { useId } from 'react';
import { cn } from '@/lib/utils';

/** 오리지널 일러스트: 체리가 떠 있는 유리병 (티저의 병 비주얼을 참고한 자체 드로잉) */
export const BOTTLE_PATH =
  'M118 18h64a6 6 0 0 1 6 6v14a4 4 0 0 1-4 4h-2v120c0 40 78 70 78 150v270c0 30-20 40-50 40H90c-30 0-50-10-50-40V312c0-80 78-110 78-150V42h-2a4 4 0 0 1-4-4V24a6 6 0 0 1 6-6Z';

export default function Bottle({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 300 640" className={cn('overflow-visible', className)} aria-hidden>
      <defs>
        <clipPath id={`clip${id}`}>
          <path d={BOTTLE_PATH} />
        </clipPath>
        <linearGradient id={`liq${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7fb4" />
          <stop offset="0.45" stopColor="#d81f63" />
          <stop offset="1" stopColor="#3b1a6b" />
        </linearGradient>
        <linearGradient id={`glass${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.75" stopColor="#bfe9ff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id={`cherry${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#ffb3cf" />
          <stop offset="0.35" stopColor="#ff2d6f" />
          <stop offset="1" stopColor="#8a0b33" />
        </radialGradient>
        <filter id={`soft${id}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* 바닥 반사광 */}
      <ellipse cx="150" cy="628" rx="130" ry="14" fill="#ff2d6f" opacity="0.35" filter={`url(#soft${id})`} />

      <g clipPath={`url(#clip${id})`}>
        <rect width="300" height="640" fill={`url(#glass${id})`} />
        {/* 액체 + 출렁이는 수면 */}
        <g className="bottle-liquid">
          <path
            d="M-300 318c37 0 37-12 75-12s37 12 75 12 37-12 75-12 37 12 75 12 37-12 75-12 37 12 75 12 37-12 75-12 37 12 75 12V660h-600Z"
            fill={`url(#liq${id})`}
            opacity="0.92"
          />
        </g>
        {/* 체리 */}
        <g className="bottle-cherries">
          <path d="M138 432c6-40 30-64 52-70M164 440c4-30 14-58 26-78" stroke="#4a1a10" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M190 362c14-8 30-6 38 2-12 6-26 6-38-2Z" fill="#3fbf7f" />
          <circle cx="132" cy="462" r="34" fill={`url(#cherry${id})`} />
          <circle cx="172" cy="470" r="30" fill={`url(#cherry${id})`} />
          <ellipse cx="122" cy="450" rx="9" ry="6" fill="#fff" opacity="0.7" />
          <ellipse cx="163" cy="459" rx="7" ry="5" fill="#fff" opacity="0.65" />
        </g>
        {/* 탄산 버블 */}
        <g className="bottle-bubbles" fill="none" stroke="#fff" strokeOpacity="0.75">
          {[
            [70, 560, 5],
            [95, 600, 3],
            [210, 590, 6],
            [235, 540, 3],
            [190, 610, 4],
            [80, 500, 3],
            [225, 470, 4],
            [110, 580, 2.5],
            [160, 600, 3.5],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} style={{ animationDelay: `${i * -0.37}s`, animationDuration: `${2.4 + (i % 4) * 0.6}s` }} />
          ))}
        </g>
        {/* 하이라이트 */}
        <path d="M58 330c0-40 30-70 52-92" stroke="#fff" strokeOpacity="0.7" strokeWidth="7" strokeLinecap="round" fill="none" />
        <rect x="58" y="350" width="10" height="200" rx="5" fill="#fff" opacity="0.45" />
        <rect x="232" y="360" width="5" height="150" rx="2.5" fill="#fff" opacity="0.3" />
        <rect x="128" y="50" width="6" height="100" rx="3" fill="#fff" opacity="0.5" />
      </g>
      <path d={BOTTLE_PATH} fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />
      <rect x="112" y="18" width="76" height="24" rx="6" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2" />
      <style>{`
        .bottle-liquid{animation:liq 4.5s linear infinite}
        @keyframes liq{to{transform:translateX(150px)}}
        .bottle-cherries{animation:bob 5s ease-in-out infinite;transform-origin:150px 460px}
        @keyframes bob{50%{transform:translateY(-10px) rotate(-4deg)}}
        .bottle-bubbles circle{animation-name:rise;animation-timing-function:ease-in;animation-iteration-count:infinite}
        @keyframes rise{from{transform:translateY(0);opacity:0}15%{opacity:1}to{transform:translateY(-260px);opacity:0}}
        @media (prefers-reduced-motion: reduce){.bottle-liquid,.bottle-cherries,.bottle-bubbles circle{animation:none}}
      `}</style>
    </svg>
  );
}
