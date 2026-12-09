import { useId } from 'react';
import { cn } from '@/lib/utils';

/**
 * SINCE A-TEENs 공식 SA 글리터 모노그램 로고 (업로드된 공식 로고 형태 기반 벡터)
 * 세리프 S와 A가 교차하고 중앙 교차점에 다이아몬드 별빛이 빛나는 실버·라벤더 크리스탈 엠블럼.
 */
export function BrandMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 120 120" className={cn('overflow-visible', className)} aria-hidden>
      <defs>
        <linearGradient id={`metal${id}`} x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#dcd2ff" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#a794f2" />
          <stop offset="100%" stopColor="#f3e8ff" />
        </linearGradient>
        <linearGradient id={`rim${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#c5b4ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7c63d6" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`halo${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dcd2ff" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#a78bfa" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`flare${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="35%" stopColor="#e5dcff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 부드러운 원형 후광 (SVG filter 미사용으로 변형 시 사각형 잔상 방지) */}
      <circle cx="60" cy="60" r="56" fill={`url(#halo${id})`} />

      {/* A 모노그램 (뒤쪽 레이어 — S와 중앙에서 교차) */}
      <g>
        <path
          d="M84 23 C81 26 75 33 67 48 L52 79 C49 85 46 89 42 91 L56 91 C54 88 55 84 58 78 L65 64 L78 64 L85 82 C87 87 86 90 83 92 L101 92 C97 90 94 86 92 80 L76 37 C79 31 83 26 87 24 Z M68 58 L74 44 L79 58 Z"
          fill={`url(#metal${id})`}
          stroke={`url(#rim${id})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* S 모노그램 (앞쪽 메인 곡선 — 날렵한 상/하단 세리프) */}
        <path
          d="M74 28 C67 18 52 14 39 19 C26 24 21 36 27 46 C32 54 43 58 55 63 C66 68 74 74 72 84 C70 93 58 98 46 96 C36 94 28 87 26 77 L21 90 C28 99 42 104 56 102 C73 100 84 89 82 75 C80 62 67 56 54 51 C42 46 34 41 36 33 C38 25 48 21 58 24 C65 26 70 31 72 38 Z"
          fill={`url(#metal${id})`}
          stroke={`url(#rim${id})`}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* 크리스탈 표면 하이라이트 패싯 */}
        <path
          d="M42 22 C33 25 29 33 32 40 M76 74 C77 84 68 94 56 97 M76 41 L90 81"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* 중앙 교차점 다이아몬드 별빛(Sparkle) */}
      <circle cx="58" cy="59" r="18" fill={`url(#flare${id})`} />
      <g transform="translate(58 59)">
        <path
          d="M0 -20 L2.3 -2.3 L20 0 L2.3 2.3 L0 20 L-2.3 2.3 L-20 0 L-2.3 -2.3 Z"
          fill="#ffffff"
          opacity="0.98"
        />
        <path
          d="M0 -11 L1.4 -1.4 L11 0 L1.4 1.4 L0 11 L-1.4 1.4 L-11 0 L-1.4 -1.4 Z"
          transform="rotate(45)"
          fill="#e9d8ff"
          opacity="0.9"
        />
      </g>
      {/* 상단 보조 별빛 */}
      <path d="M58 32 L59.4 36.6 L64 38 L59.4 39.4 L58 44 L56.6 39.4 L52 38 L56.6 36.6 Z" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}

/**
 * Hero 중앙 2nd Mini Album [GLITTER] 대형 3D 크리스탈 오브제
 * 공식 SA 글리터 모노그램 + [GLITTER] 크롬 오르빗 링 + 다이아몬드 별빛 애니메이션.
 */
export function GlitterEmblem({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 420 520" className={cn('overflow-visible', className)} aria-hidden>
      <defs>
        <radialGradient id={`aura${id}`} cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="35%" stopColor="#c4b5fd" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#7fd6ff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0a0709" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`orbit${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#d8ccff" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#8fdcff" stopOpacity="0.45" />
          <stop offset="80%" stopColor="#f5c6ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`gem${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d6c8ff" />
          <stop offset="100%" stopColor="#7d64d9" />
        </linearGradient>
        <radialGradient id={`floor${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b9a4ff" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#b9a4ff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#b9a4ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 바닥 & 배면 프리즘 오라 */}
      <ellipse cx="210" cy="472" rx="155" ry="24" fill={`url(#floor${id})`} />
      <circle cx="210" cy="245" r="205" fill={`url(#aura${id})`} />

      {/* 뒤쪽 궤도 링 */}
      <g className="glitter-orbit-slow" style={{ transformOrigin: '210px 245px' }}>
        <ellipse
          cx="210"
          cy="245"
          rx="186"
          ry="74"
          transform="rotate(-22 210 245)"
          fill="none"
          stroke={`url(#orbit${id})`}
          strokeWidth="2.4"
          opacity="0.85"
        />
        <ellipse
          cx="210"
          cy="245"
          rx="156"
          ry="56"
          transform="rotate(18 210 245)"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
      </g>

      {/* 수직 프리즘 빔 */}
      <line x1="210" y1="36" x2="210" y2="454" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="60" y1="245" x2="360" y2="245" stroke="#dcd0ff" strokeOpacity="0.18" strokeWidth="1" />

      {/* 중앙 대형 공식 SA 글리터 모노그램 */}
      <g transform="translate(60 95) scale(2.5)">
        <BrandMark />
      </g>

      {/* 떠다니는 다이아몬드 컷 젬 & 반짝임 별빛 */}
      <g className="glitter-twinkle-a" style={{ transformOrigin: '342px 158px' }}>
        <path d="M342 132 L345.5 154.5 L368 158 L345.5 161.5 L342 184 L338.5 161.5 L316 158 L338.5 154.5 Z" fill="#ffffff" />
      </g>
      <g className="glitter-twinkle-b" style={{ transformOrigin: '84px 334px' }}>
        <path d="M84 314 L86.8 331.2 L104 334 L86.8 336.8 L84 354 L81.2 336.8 L64 334 L81.2 331.2 Z" fill="#e9ddff" />
      </g>
      <g className="glitter-twinkle-a" style={{ transformOrigin: '210px 62px' }}>
        <path d="M210 46 L212 60 L226 62 L212 64 L210 78 L208 64 L194 62 L208 60 Z" fill="#ffffff" opacity="0.92" />
      </g>
      <g className="glitter-twinkle-b" style={{ transformOrigin: '318px 344px' }}>
        <polygon points="318,330 330,344 318,358 306,344" fill={`url(#gem${id})`} stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />
      </g>
      <g className="glitter-twinkle-a" style={{ transformOrigin: '96px 146px' }}>
        <polygon points="96,136 105,146 96,156 87,146" fill={`url(#gem${id})`} stroke="#ffffff" strokeWidth="1" opacity="0.85" />
      </g>

      {/* 미세한 별가루 점 */}
      {[
        [136, 98, 2.2],
        [292, 108, 2.5],
        [358, 258, 2],
        [68, 230, 2.4],
        [146, 396, 2],
        [278, 404, 2.5],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#ffffff" opacity={0.55 + (i % 3) * 0.15} />
      ))}
    </svg>
  );
}
