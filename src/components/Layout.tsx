import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** DENMU식 6컬럼 프레임. 모든 섹션이 이 그리드를 공유해서 세로 라인과 정렬된다. */
export function Frame({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mx-auto grid w-full grid-cols-2 px-4 md:grid-cols-6 md:px-8', className)} {...rest}>
      {children}
    </div>
  );
}

/** 화면 전체에 깔리는 세로 그리드 라인 */
export function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1]">
      <Frame className="h-full">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className={cn('h-full border-l border-line', i >= 2 && 'hidden md:block', (i === 1 || i === 5) && 'border-r', i === 1 && 'md:border-r-0')}
          />
        ))}
      </Frame>
    </div>
  );
}

export function Cherry({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M22 40C24 24 34 12 46 6M40 44c0-14 2-28 6-38" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M46 6c8-3 15 0 16 4-7 3-12 2-16-4Z" fill="currentColor" />
      <circle cx="19" cy="47" r="12" fill="currentColor" />
      <circle cx="42" cy="50" r="11" fill="currentColor" />
      <ellipse cx="15" cy="43" rx="3.5" ry="2.4" fill="#fff" opacity="0.8" />
      <ellipse cx="38" cy="46" rx="3" ry="2" fill="#fff" opacity="0.8" />
    </svg>
  );
}

/** 섹션 머리: (01) TITLE — 국문 */
export function SectionHead({ index, title, kr, right }: { index: string; title: string; kr?: string; right?: ReactNode }) {
  return (
    <Frame className="relative z-[2] pb-10 pt-28 md:pt-40">
      <span className="label text-white/50">({index})</span>
      <span className="label col-span-1 md:col-start-2">{title}</span>
      {kr && <span className="label hidden font-kr text-white/50 md:col-start-3 md:block">{kr}</span>}
      {right && <span className="label col-span-2 mt-2 text-white/50 md:col-span-2 md:col-start-5 md:mt-0 md:text-right">{right}</span>}
    </Frame>
  );
}
