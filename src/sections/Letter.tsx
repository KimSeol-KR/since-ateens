import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BrandMark } from '@/components/BrandMark';
import FizzCanvas from '@/components/FizzCanvas';
import { SectionHead } from '@/components/Layout';
import { LETTER } from '@/data';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 화이트캐슬 공식 홍보모델 콜라보 초대장. 스크롤로 봉투에서 빠져나오고, 마우스로 기울어진다. */
export default function Letter() {
  const root = useRef<HTMLElement>(null);
  const paper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        paper.current,
        { yPercent: 55, rotate: -6, scale: 0.92 },
        {
          yPercent: 0,
          rotate: -1.8,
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
      <SectionHead index="03" title="Special invitation" kr="화이트캐슬 초대장" right={LETTER.eyebrow} />
      <div className="absolute inset-x-0 bottom-0 top-40 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_70%,transparent)] bg-[radial-gradient(80%_60%_at_50%_60%,rgba(197,180,255,0.35),rgba(235,146,216,0.18)_50%,transparent)]">
        <FizzCanvas variant="glitter" density={45} />
      </div>

      <div className="relative z-[2] flex justify-center px-4 pb-40 pt-6 [perspective:1400px]">
        {/* 봉투 */}
        <div
          aria-hidden
          className="absolute bottom-24 left-1/2 h-[42%] w-[min(92vw,580px)] -translate-x-1/2 bg-gradient-to-b from-[#9c7be6] to-[#c764ab] [clip-path:polygon(0_0,50%_45%,100%_0,100%_100%,0_100%)]"
        />
        <div
          ref={paper}
          className="relative w-[min(90vw,540px)] bg-paper px-7 pb-12 pt-14 text-[#251a30] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65)] [transform-style:preserve-3d] md:px-9"
        >
          {/* 날개 클립 + 공식 SA 엠블럼 */}
          <div className="absolute -top-6 left-1/2 flex -translate-x-1/2 items-center">
            <span className="h-6 w-10 -skew-x-12 rounded-[60%_10%_60%_10%] bg-white shadow" />
            <span className="mx-[-6px] grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#6d52cf] to-[#c45da3] text-white shadow-lg">
              <BrandMark className="h-7 w-7" />
            </span>
            <span className="h-6 w-10 skew-x-12 rounded-[10%_60%_10%_60%] bg-white shadow" />
          </div>

          <p className="label text-[#6b52c7]">{LETTER.eyebrow}</p>
          <p className="mt-1 font-serif text-3xl italic text-[#b23d8b] md:text-4xl">{LETTER.greeting}</p>
          <p className="mt-1 font-serif text-[2rem] italic leading-[1.05] text-[#3f3585]">
            {LETTER.headline[0]}
            <br />
            {LETTER.headline[1]}
          </p>

          {/* 화이트캐슬 공식 콜라보 비주얼 */}
          <div className="mt-5 overflow-hidden border border-[#251a30]/15 bg-[#1a1326] shadow-md">
            <img
              src={LETTER.image}
              alt={LETTER.imageAlt}
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>

          <div className="mt-5 space-y-2 font-kr text-[14px] leading-relaxed text-[#251a30]/85 md:text-[15px]">
            {LETTER.body.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {LETTER.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[#6b52c7]/30 bg-[#6b52c7]/10 px-2.5 py-0.5 font-kr text-[11px] text-[#4b3599]">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={LETTER.ctaHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-serif text-xl italic text-[#4b3599] hover:text-[#b23d8b]"
          >
            <span aria-hidden>➺</span> {LETTER.ctaLabel} ↗
          </a>
          <span className="absolute bottom-4 right-6 font-serif text-xs italic text-[#251a30]/50">{LETTER.signature}</span>
        </div>
      </div>
    </section>
  );
}
