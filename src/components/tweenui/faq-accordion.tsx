/**
 * FAQ Accordion — tween-ui 호환 (같은 경로·같은 props)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/faq-accordion --overwrite
 */
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(SplitText);

export interface FaqAccordionProps {
  items: { question: ReactNode; answer: ReactNode }[];
  defaultOpen?: number | null;
  open?: number | null;
  onOpenChange?: (index: number | null) => void;
  collapsible?: boolean;
  className?: string;
}

function Panel({ open, id, labelledBy, children }: { open: boolean; id: string; labelledBy: string; children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !text.current) return;
    const reduce = prefersReducedMotion();
    if (first.current) {
      first.current = false;
      gsap.set(el, { height: open ? 'auto' : 0 });
      return;
    }
    if (open) {
      const split = SplitText.create(text.current, { type: 'lines', mask: 'lines' });
      gsap.fromTo(el, { height: 0 }, { height: 'auto', duration: reduce ? 0 : 0.55, ease: 'power3.inOut' });
      gsap.fromTo(
        split.lines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: reduce ? 0 : 0.6,
          stagger: reduce ? 0 : 0.07,
          delay: reduce ? 0 : 0.15,
          ease: 'power3.out',
          onComplete: () => split.revert(),
        },
      );
    } else {
      gsap.to(el, { height: 0, duration: reduce ? 0 : 0.45, ease: 'power3.inOut' });
    }
  }, [open]);

  return (
    <div ref={wrap} id={id} role="region" aria-labelledby={labelledBy} className="overflow-hidden">
      <div ref={text} className="pb-6 pr-12 font-kr text-[15px] leading-relaxed text-white/75">
        {children}
      </div>
    </div>
  );
}

export default function FaqAccordion({
  items,
  defaultOpen = 0,
  open: controlled,
  onOpenChange,
  collapsible = true,
  className,
}: FaqAccordionProps) {
  const [internal, setInternal] = useState<number | null>(defaultOpen);
  const open = controlled !== undefined ? controlled : internal;
  const uid = useId();

  const toggle = (i: number) => {
    const next = open === i ? (collapsible ? null : i) : i;
    setInternal(next);
    onOpenChange?.(next);
  };

  return (
    <div className={cn('border-t border-white/25', className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const bid = `${uid}-b${i}`;
        const pid = `${uid}-p${i}`;
        return (
          <div key={i} className="border-b border-white/25">
            <button
              id={bid}
              type="button"
              aria-expanded={isOpen}
              aria-controls={pid}
              onClick={() => toggle(i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left font-kr text-lg font-medium"
            >
              <span>{it.question}</span>
              <span aria-hidden className="relative block h-4 w-4 shrink-0">
                <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                <span
                  className={cn(
                    'absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen && 'rotate-90 scale-y-0',
                  )}
                />
              </span>
            </button>
            <Panel open={isOpen} id={pid} labelledBy={bid}>
              {it.answer}
            </Panel>
          </div>
        );
      })}
    </div>
  );
}
