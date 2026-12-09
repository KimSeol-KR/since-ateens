import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Frame, SectionHead } from '@/components/Layout';
import FlipCard from '@/components/tweenui/flip-card';
import { GROUP, MEMBERS, memberImage } from '@/data';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OFFSETS = [
  'sm:mt-0 lg:mt-0',
  'sm:mt-16 lg:mt-[12vh]',
  'sm:mt-0 lg:mt-[24vh]',
  'sm:mt-16 lg:mt-[36vh]',
];

export default function Members() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // 거대한 아웃라인 타이틀이 가로로 흘러감
      gsap.fromTo('[data-big]', { xPercent: 8 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } });
      // 카드마다 다른 속도로 떠오르는 패럴랙스 (DENMU 스태거드 카드)
      gsap.utils.toArray<HTMLElement>('[data-member]').forEach((el, i) => {
        gsap.from(el, { y: 100 + i * 32, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
      });
    },
    { scope: root },
  );

  return (
    <section id="members" ref={root} className="relative overflow-hidden pb-20">
      <SectionHead index="02" title="Members" kr="멤버" right={`${MEMBERS.length} members · hover or tap to flip`} />

      <div aria-hidden className="relative z-[2] whitespace-nowrap">
        <p data-big className="wide outline-text text-[18vw] font-extrabold uppercase leading-[0.85] tracking-tight">
          {MEMBERS.map((m) => m.roman).join(' · ')} ·
        </p>
      </div>

      <Frame className="relative z-[2] mt-14">
        <div className="col-span-2 grid grid-cols-1 gap-x-4 gap-y-14 sm:grid-cols-2 md:col-span-6 lg:grid-cols-4 lg:gap-y-0">
          {MEMBERS.map((m, i) => (
            <div key={m.roman} data-member className={cn(OFFSETS[i % OFFSETS.length])}>
              <FlipCard
                eyebrow={m.isNew ? `${m.no} · NEW` : m.no}
                title={m.roman}
                subtitle={m.name}
                description={m.description}
                image={memberImage(m)}
                imageAlt={`${m.name} 프로필`}
                features={m.features}
                href={m.instagram ?? GROUP.instagram}
                ctaText="Instagram"
              />
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xl font-medium tracking-tight xl:text-2xl">
                  {m.roman.charAt(0) + m.roman.slice(1).toLowerCase()}
                  <span className="ml-2 font-kr text-sm text-white/50 xl:text-base">{m.name}</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {m.isNew && <span className="chip !border-glitter bg-glitter-deep/30 text-prism">New</span>}
                  <span className="chip">{m.code}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    </section>
  );
}
