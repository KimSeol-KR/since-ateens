import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Frame, SectionHead } from '@/components/Layout';
import { Modal } from '@/components/Overlays';
import SlidingTabs from '@/components/tweenui/sliding-tabs';
import { GROUP, NEWS, type NewsTag } from '@/data';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

const TABS = [
  { value: 'all', label: 'All' },
  { value: 'release', label: 'Release' },
  { value: 'stage', label: 'Stage' },
  { value: 'event', label: 'Event' },
];

export default function News() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<'all' | NewsTag>('all');
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const items = useMemo(() => NEWS.map((n, i) => ({ ...n, i })).filter((n) => filter === 'all' || n.tag === filter), [filter]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        list.current!.children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: list.current, start: 'top 85%' } },
      );
    },
    { scope: root, dependencies: [filter] },
  );

  const open = openIdx !== null ? NEWS[openIdx] : null;

  return (
    <section id="news" ref={root} className="relative pb-24">
      <SectionHead index="04" title="Latest news" kr="소식" right={`${NEWS.length} posts from ${GROUP.handle}`} />
      <Frame className="relative z-[2] gap-y-12">
        <div className="col-span-2 md:sticky md:top-24 md:self-start">
          <h2 className="wide text-[13vw] font-extrabold uppercase leading-[0.86] text-white/90 md:text-[5.2vw]">
            Latest
            <br />
            News
          </h2>
          <SlidingTabs items={TABS} value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="mt-8" />
        </div>

        <div ref={list} className="col-span-2 grid grid-cols-2 gap-x-0 gap-y-16 md:col-span-4 md:grid-cols-4 md:gap-y-24">
          {items.map((n, k) => (
            <article
              key={n.i}
              className={cn(
                'col-span-2 flex flex-col items-start md:px-2',
                k % 2 === 0 ? 'md:col-start-1' : 'md:col-start-3 md:mt-24',
              )}
            >
              <div className="flex items-center gap-2">
                <time className="label text-white/50">{n.date}</time>
                <span className="chip !border-white/40 !text-[10px] text-white/70">{n.tag}</span>
              </div>
              <h3 className="mt-2 text-[22px] font-medium uppercase leading-[1.1] tracking-tight">{n.title}</h3>
              <p className="mt-3 font-kr text-[14px] leading-relaxed text-white/65">{n.excerpt}</p>
              <button type="button" onClick={() => setOpenIdx(n.i)} className="label mt-4 border-b border-white/50 pb-0.5 hover:border-bubble hover:text-bubble">
                Read more
              </button>
            </article>
          ))}
        </div>
      </Frame>

      <Modal open={!!open} onClose={() => setOpenIdx(null)} label={open?.title ?? ''}>
        {open && (
          <>
            <time className="label text-white/50">{open.date}</time>
            <h3 className="mt-2 pr-16 text-3xl font-medium uppercase leading-tight">{open.title}</h3>
            <p className="mt-6 whitespace-pre-line font-kr text-[15px] leading-[1.8] text-white/80">{open.body}</p>
            <a href={GROUP.instagram} target="_blank" rel="noreferrer" className="label mt-8 inline-block border border-white px-3 py-2 hover:bg-white hover:text-ink">
              View post on Instagram ↗
            </a>
          </>
        )}
      </Modal>
    </section>
  );
}
