import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Frame, SectionHead } from '@/components/Layout';
import FlipCard from '@/components/tweenui/flip-card';
import { GROUP, MEMBERS, memberImage } from '@/data';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OFFSETS = ['md:mt-0', 'md:mt-[18vh]', 'md:mt-[36vh]'];

export default function Members() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // 거대한 아웃라인 타이틀이 가로로 흘러감
      gsap.fromTo('[data-big]', { xPercent: 8 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } });
      // 카드마다 다른 속도로 떠오르는 패럴랙스 (DENMU 스태거드 카드)
      gsap.utils.toArray<HTMLElement>('[data-member]').forEach((el, i) => {
        gsap.from(el, { y: 120 + i * 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
      });
    },
    { scope: root },
  );

  return (
    <section id="members" ref={root} className="relative overflow-hidden pb-20">
      <SectionHead index="02" title="Members" kr="멤버" right={`${MEMBERS.length} members · hover or tap to flip`} />

      <div aria-hidden className="relative z-[2] whitespace-nowrap">
        <p data-big className="wide outline-text text-[18vw] font-extrabold uppercase leading-[0.85] tracking-tight">
          Roha · Jeongyun · Gwiyeon ·
        </p>
      </div>

      <Frame className="relative z-[2] mt-14 gap-y-14 md:gap-y-0">
        {MEMBERS.map((m, i) => (
          <div key={m.roman} data-member className={cn('col-span-2 md:px-2', OFFSETS[i])}>
            <FlipCard
              eyebrow={m.no}
              title={m.roman}
              subtitle={m.name}
              description={m.description}
              image={memberImage(m)}
              imageAlt={`${m.name} 프로필`}
              features={m.features}
              href={GROUP.instagram}
              ctaText="Instagram"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-2xl font-medium tracking-tight">
                {m.roman.charAt(0) + m.roman.slice(1).toLowerCase()}
                <span className="ml-2 font-kr text-base text-white/50">{m.name}</span>
              </span>
              <span className="chip">{m.code}</span>
            </div>
          </div>
        ))}
      </Frame>
    </section>
  );
}
