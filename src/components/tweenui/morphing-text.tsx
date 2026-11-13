/**
 * Morphing Text — tween-ui 호환 (같은 경로·같은 props)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/morphing-text --overwrite
 */
import { createElement, Fragment, useId, useRef, type HTMLAttributes } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export interface MorphingTextProps extends HTMLAttributes<HTMLElement> {
  words: string[];
  prefix?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  morphDuration?: number;
  pauseDuration?: number;
  maxBlur?: number;
  fixedWidth?: boolean;
  wordAlign?: 'left' | 'center' | 'right';
  wordClassName?: string;
}

export default function MorphingText({
  words,
  prefix,
  as,
  morphDuration = 1.2,
  pauseDuration = 1.8,
  maxBlur = 16,
  fixedWidth = false,
  wordAlign = 'left',
  wordClassName,
  className,
  ...rest
}: MorphingTextProps) {
  const root = useRef<HTMLElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLSpanElement>(null);
  const fid = `goo${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  useGSAP(
    () => {
      if (words.length < 2 || prefersReducedMotion() || !slot.current || !a.current || !b.current) return;
      const widthOf = (word: string) => {
        measure.current!.textContent = word;
        return measure.current!.getBoundingClientRect().width;
      };
      const firstW = widthOf(words[0]);
      gsap.set(slot.current, { width: firstW });

      let i = 0;
      let front = a.current;
      let backEl = b.current;
      let timer: gsap.core.Tween | null = null;
      let visible = true;

      const step = () => {
        if (!visible) {
          timer = gsap.delayedCall(0.5, step);
          return;
        }
        const next = (i + 1) % words.length;
        backEl.textContent = words[next];
        const tl = gsap.timeline({
          onStart: () => slot.current && (slot.current.style.filter = `url(#${fid})`),
          onComplete: () => {
            if (slot.current) slot.current.style.filter = 'none';
            [front, backEl] = [backEl, front];
            i = next;
            timer = gsap.delayedCall(pauseDuration, step);
          },
        });
        tl.fromTo(front, { filter: 'blur(0px)', opacity: 1 }, { filter: `blur(${maxBlur}px)`, opacity: 0, duration: morphDuration, ease: 'power2.inOut' }, 0)
          .fromTo(backEl, { filter: `blur(${maxBlur}px)`, opacity: 0 }, { filter: 'blur(0px)', opacity: 1, duration: morphDuration, ease: 'power2.inOut' }, 0);
        if (!fixedWidth) tl.to(slot.current, { width: widthOf(words[next]), duration: morphDuration, ease: 'power3.inOut' }, 0);
      };

      gsap.set(b.current, { opacity: 0 });
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(root.current!);
      timer = gsap.delayedCall(pauseDuration, step);
      return () => {
        timer?.kill();
        io.disconnect();
      };
    },
    { scope: root, dependencies: [words.join('|')] },
  );

  const Tag = as ?? (prefix ? 'h2' : 'span');
  const justify = wordAlign === 'center' ? 'left-1/2 -translate-x-1/2' : wordAlign === 'right' ? 'right-0' : 'left-0';

  const lines = prefix?.split('\n') ?? [];
  return createElement(
    Tag,
    { ref: root, className: cn('relative', className), ...rest },
    <>
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id={fid}>
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
        </filter>
      </svg>
      <span className="sr-only">
        {prefix?.replace(/\n/g, ' ')} {words[0]}
      </span>
      <span aria-hidden>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {line}
            {i < lines.length - 1 ? <br /> : ' '}
          </Fragment>
        ))}
        <span ref={slot} className={cn('relative inline-block whitespace-nowrap align-baseline', wordClassName)}>
          <span className="invisible">{words[0]}</span>
          <span ref={a} className={cn('absolute top-0 whitespace-nowrap', justify)}>
            {words[0]}
          </span>
          <span ref={b} className={cn('absolute top-0 whitespace-nowrap', justify)} />
          <span ref={measure} className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap" />
        </span>
      </span>
    </>,
  );
}
