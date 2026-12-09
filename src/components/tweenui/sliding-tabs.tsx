/**
 * Sliding Tabs — tween-ui 호환 (같은 경로·같은 props). 인디케이터 색만 체리 핑크로.
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/sliding-tabs --overwrite
 */
import { useCallback, useRef, useState, type HTMLAttributes } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export interface SlidingTabsItem {
  value: string;
  label: string;
  href?: string;
}

export interface SlidingTabsProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  items: SlidingTabsItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export default function SlidingTabs({ items, defaultValue, value, onValueChange, className, ...rest }: SlidingTabsProps) {
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const active = value ?? internal;
  const shown = useRef(false);

  const moveTo = useCallback((el: HTMLElement | null, instant = false) => {
    if (!el || !pill.current || !nav.current) return;
    const reduce = prefersReducedMotion() || instant;
    const navBox = nav.current.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const to = { x: box.left - navBox.left, width: box.width, height: box.height, y: box.top - navBox.top };
    if (!shown.current) {
      gsap.set(pill.current, to);
      gsap.fromTo(pill.current, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: reduce ? 0 : 0.35, ease: 'back.out(2)' });
      shown.current = true;
    } else {
      gsap.to(pill.current, { ...to, duration: reduce ? 0 : 0.45, ease: 'power3.out' });
    }
  }, []);

  const activeEl = () => nav.current?.querySelector<HTMLElement>('[aria-current="true"]') ?? null;

  useGSAP(
    () => {
      moveTo(activeEl(), true);
      const onResize = () => moveTo(activeEl(), true);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    },
    { scope: nav, dependencies: [active] },
  );

  const Tag = (it: SlidingTabsItem) => (it.href ? 'a' : 'button');

  return (
    <nav
      ref={nav}
      className={cn('relative inline-flex flex-wrap items-center gap-1 rounded-full border border-white/25 p-1', className)}
      onMouseLeave={() => moveTo(activeEl())}
      onFocus={(e) => moveTo((e.target as HTMLElement).closest('[data-tab]'))}
      {...rest}
    >
      <span ref={pill} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-full bg-glitter-deep opacity-0" />
      {items.map((it) => {
        const Comp = Tag(it);
        const isActive = it.value === active;
        return (
          <Comp
            key={it.value}
            data-tab
            {...(it.href ? { href: it.href } : { type: 'button' as const })}
            aria-current={isActive ? 'true' : undefined}
            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => moveTo(e.currentTarget)}
            onClick={() => {
              setInternal(it.value);
              onValueChange?.(it.value);
            }}
            className={cn(
              'label relative z-10 rounded-full px-4 py-2 transition-colors',
              isActive ? 'text-white' : 'text-white/60 hover:text-white',
            )}
          >
            {it.label}
          </Comp>
        );
      })}
    </nav>
  );
}
