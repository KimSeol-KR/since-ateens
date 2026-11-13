/**
 * Number Counter — tween-ui 호환 (같은 경로·같은 props)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/number-counter --overwrite
 */
import { useEffect, useRef, useState } from 'react';
import NumberFlow, { type Format } from '@number-flow/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

export interface NumberCounterProps {
  value: number;
  duration?: number;
  delay?: number;
  instant?: boolean;
  format?: Format;
  className?: string;
}

export default function NumberCounter({
  value,
  duration = 1.8,
  delay = 0,
  instant = false,
  format,
  className,
}: NumberCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(value);
      return;
    }
    let timer: number | undefined;
    const fire = () => {
      timer = window.setTimeout(() => setShown(value), delay * 1000);
    };
    if (instant) {
      fire();
      return () => window.clearTimeout(timer);
    }
    const scroller = ref.current?.closest('[data-counter-scroller]') ?? undefined;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 90%',
      once: true,
      scroller,
      onEnter: fire,
    });
    return () => {
      st.kill();
      window.clearTimeout(timer);
    };
  }, [value, delay, instant]);

  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={shown}
        format={format}
        transformTiming={{ duration: duration * 1000, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
        spinTiming={{ duration: duration * 1000, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
        willChange
      />
    </span>
  );
}
