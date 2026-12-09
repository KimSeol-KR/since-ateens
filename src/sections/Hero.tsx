import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Bottle from '@/components/Bottle';
import FizzCanvas from '@/components/FizzCanvas';
import { Frame } from '@/components/Layout';
import MorphingText from '@/components/tweenui/morphing-text';
import { ALBUM, GROUP } from '@/data';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const bottle = useRef<HTMLDivElement>(null);
  const mission = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!ready) return;
      const reduce = prefersReducedMotion();
      if (!reduce) {
        gsap.from(bottle.current, { yPercent: 30, opacity: 0, rotate: 8, duration: 1.6, ease: 'expo.out', delay: 0.2 });
        gsap.from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1, stagger: 0.1, delay: 0.6, ease: 'power3.out' });
        // 병이 둥둥 떠 있고, 마우스를 따라 살짝 기운다
        gsap.to('[data-float]', { y: -16, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        const rx = gsap.quickTo(bottle.current, 'rotationY', { duration: 1, ease: 'power3' });
        const rz = gsap.quickTo(bottle.current, 'rotation', { duration: 1, ease: 'power3' });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          rx(nx * 24);
          rz(nx * -6);
        };
        window.addEventListener('pointermove', onMove);
        // 스크롤하면 병이 위로 빠지며 작아진다
        gsap.to(bottle.current, {
          yPercent: -25,
          scale: 0.85,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        // DENMU 미션 문구: 줄 단위로 스크롤에 따라 밝아짐
        const split = SplitText.create(mission.current, { type: 'lines' });
        gsap.fromTo(
          split.lines,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.3,
            ease: 'none',
            scrollTrigger: { trigger: mission.current, start: 'top 85%', end: 'bottom 45%', scrub: true },
          },
        );
        return () => window.removeEventListener('pointermove', onMove);
      }
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section id="home" ref={root} className="relative isolate">
      {/* 배경: 핑크·블루 블룸 + 탄산 버블 */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[8%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,45,111,0.45),rgba(127,214,255,0.12)_60%,transparent)] blur-2xl" />
        <div className="absolute left-[20%] top-[40%] h-[40vh] w-[40vh] rounded-full bg-[radial-gradient(closest-side,rgba(127,214,255,0.25),transparent)] blur-2xl" />
        <FizzCanvas />
      </div>

      <Frame className="relative min-h-[100svh] pt-6">
        {/* 좌측: 모핑 태그라인 */}
        <div data-hero-fade className="relative z-[3] col-span-2 self-start md:col-span-2 md:pl-2 md:pt-6">
          <span className="label text-white/50">Since A-TEENs presents</span>
          <MorphingText
            as="p"
            prefix={'unwrap the\nfizz you'}
            words={['hold', 'feel', 'taste', 'dream']}
            className="mt-3 font-serif text-5xl italic leading-[0.95] md:text-6xl"
            wordClassName="text-bubble"
          />
        </div>

        {/* 중앙: 병 */}
        <div className="pointer-events-none absolute inset-x-0 top-[6vh] z-[2] flex justify-center [perspective:1200px]">
          <div ref={bottle} className="[transform-style:preserve-3d]">
            <div data-float>
              <Bottle className="h-[56vh] max-h-[760px] w-auto md:h-[72vh] drop-shadow-[0_40px_80px_rgba(255,45,111,0.35)]" />
            </div>
          </div>
        </div>

        {/* 우측: 릴리즈 정보 */}
        <div data-hero-fade className="relative z-[3] col-span-2 mt-8 self-start text-left md:col-span-2 md:col-start-5 md:mt-0 md:pt-6 md:text-right">
          <span className="label text-white/50">New release</span>
          <p className="wide mt-2 text-2xl font-bold uppercase leading-none md:text-3xl">{ALBUM.title}</p>
          <div className="mt-3 flex flex-wrap gap-1.5 md:justify-end">
            <span className="chip">{ALBUM.code}</span>
            <span className="chip">{ALBUM.kind}</span>
            <span className="chip">{ALBUM.release}</span>
          </div>
          <a href="#album" className="label mt-4 inline-block border-b border-white/60 pb-0.5 hover:text-bubble">
            Listen now ↓
          </a>
        </div>
      </Frame>

      {/* DENMU 미션 스테이트먼트 */}
      <Frame className="relative z-[3] -mt-[18vh] pb-32">
        <p
          ref={mission}
          className="condensed col-span-2 text-[9vw] font-semibold uppercase leading-[0.98] md:col-span-4 md:col-start-2 md:text-[3.6vw]"
        >
          {GROUP.mission}
        </p>
        <p data-hero-fade className="col-span-2 mt-6 font-kr text-lg text-white/70 md:col-span-3 md:col-start-2">
          {GROUP.missionKr}
        </p>
      </Frame>

      {/* 마퀴 */}
      <div className="relative z-[3] overflow-hidden border-y border-white/20 bg-cherry py-3 text-white">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap motion-reduce:animate-none">
          {Array.from({ length: 2 }, (_, k) => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1}>
              {['GLITTER', 'Title · SELECT', '2nd Mini Album', '신스에이틴즈', 'Cherry Coke', 'Since A-TEENs', 'Roha · Jeongyun · Gwiyeon · Seulbi', 'SYNSETEENS'].map((t) => (
                <span key={t + k} className="wide flex items-center gap-10 text-sm font-bold uppercase">
                  {t} <span aria-hidden>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
