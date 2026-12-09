import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import TextRollButton from '@/components/tweenui/text-roll-button';
import { BrandMark } from '@/components/BrandMark';
import { Frame } from '@/components/Layout';
import { NAV } from '@/data';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

/** 상단을 꽉 채우고 위쪽이 살짝 잘리는 대형 크롬 워드마크 + 공식 SA 모노그램 로고 */
export function Wordmark({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      gsap.from('[data-split]', { yPercent: 115, rotateX: -60, duration: 1.2, stagger: 0.12, ease: 'expo.out' });
      gsap.from('[data-wm-mark]', { scale: 0, rotate: -24, duration: 1, delay: 0.35, ease: 'back.out(2.2)' });
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <h1 ref={ref} className="relative z-[2] select-none px-4 pb-2 pt-5 leading-none [perspective:800px] md:px-8 md:pb-3 md:pt-8" aria-label="SINCE A-TEENs">
      <span aria-hidden className="wide flex items-center justify-between overflow-hidden whitespace-nowrap py-1 text-[8.4vw] font-extrabold uppercase tracking-[-0.02em]">
        <span data-split className="chrome-text inline-block">Since</span>
        <span data-wm-mark className="inline-flex items-center justify-center">
          <BrandMark className="h-[7.8vw] w-[7.8vw]" />
        </span>
        <span data-split className="chrome-text inline-block">A–Teens</span>
      </span>
    </h1>
  );
}

export function Nav({ active }: { active: string }) {
  return (
    <nav aria-label="Primary" className="sticky top-0 z-40 bg-gradient-to-b from-ink/55 via-ink/45 to-ink/10 backdrop-blur-md border-b border-white/[0.06]">
      <Frame className="!grid-cols-6 overflow-x-auto py-1.5">
        {NAV.map((n) => (
          <div key={n.id} className="min-w-0 px-0.5 md:px-1.5">
            <TextRollButton
              onClick={() => document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' })}
              aria-current={active === n.id ? 'true' : undefined}
              className={cn(
                'w-full justify-start rounded-none bg-transparent px-1.5 py-0.5 text-[10px] font-medium uppercase md:px-2 md:text-[11px]',
                active === n.id ? 'bg-white text-ink' : 'text-white hover:text-glitter',
              )}
            >
              {n.label}
            </TextRollButton>
          </div>
        ))}
      </Frame>
    </nav>
  );
}
