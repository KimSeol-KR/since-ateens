import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import FizzCanvas from '@/components/FizzCanvas';
import { Cherry, SectionHead } from '@/components/Layout';
import { LETTER } from '@/data';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 티저 포스터의 초대장 문구를 종이 편지로. 스크롤로 봉투에서 빠져나오고, 마우스로 기울어진다. */
export default function Letter() {
  const root = useRef<HTMLElement>(null);
  const paper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        paper.current,
        { yPercent: 55, rotate: -8, scale: 0.9 },
        {
          yPercent: 0,
          rotate: -2.5,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center 55%', scrub: 1 },
        },
      );
      const rx = gsap.quickTo(paper.current, 'rotationX', { duration: 0.8, ease: 'power3' });
      const ry = gsap.quickTo(paper.current, 'rotationY', { duration: 0.8, ease: 'power3' });
      const el = root.current!;
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
      };
      el.addEventListener('pointermove', move);
      return () => el.removeEventListener('pointermove', move);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden">
      <SectionHead index="03" title="A sweet invitation" kr="초대장" />
      <div className="absolute inset-x-0 bottom-0 top-40 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_70%,transparent)] bg-[radial-gradient(80%_60%_at_50%_60%,rgba(229,184,255,0.35),rgba(255,45,111,0.15)_50%,transparent)]">
        <FizzCanvas density={40} />
      </div>

      <div className="relative z-[2] flex justify-center px-4 pb-40 pt-6 [perspective:1400px]">
        {/* 봉투 */}
        <div aria-hidden className="absolute bottom-24 left-1/2 h-[44%] w-[min(92vw,560px)] -translate-x-1/2 bg-cherry-deep [clip-path:polygon(0_0,50%_45%,100%_0,100%_100%,0_100%)]" />
        <div
          ref={paper}
          className="relative w-[min(88vw,500px)] bg-paper px-8 pb-10 pt-14 text-[#2c1a22] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] [transform-style:preserve-3d]"
        >
          {/* 날개 클립 */}
          <div className="absolute -top-6 left-1/2 flex -translate-x-1/2 items-center">
            <span className="h-6 w-10 -skew-x-12 rounded-[60%_10%_60%_10%] bg-white shadow" />
            <span className="mx-[-6px] grid h-10 w-10 place-items-center rounded-full bg-cherry text-white shadow-lg">
              <span className="font-serif text-lg italic">SA</span>
            </span>
            <span className="h-6 w-10 skew-x-12 rounded-[10%_60%_10%_60%] bg-white shadow" />
          </div>
          <p className="flex items-center gap-2 font-serif text-4xl italic text-cherry-deep">
            {LETTER.greeting} <Cherry className="h-6 w-6 text-cherry" />
          </p>
          <p className="mt-2 font-serif text-[2.1rem] italic leading-[1.05] text-[#1f4f9c]">
            {LETTER.headline[0]}
            <br />
            {LETTER.headline[1]}
          </p>
          <div className="mt-6 space-y-1 text-[15px] leading-relaxed">
            {LETTER.body.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <a href="#popup" className="mt-8 inline-flex items-center gap-2 font-serif text-xl italic text-[#1f4f9c] hover:text-cherry">
            <span aria-hidden>➺</span> read more!
          </a>
          <span className="absolute bottom-4 right-6 font-serif text-sm italic text-[#2c1a22]/50">— Cherry Coke</span>
        </div>
      </div>
    </section>
  );
}
