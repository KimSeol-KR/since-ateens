/**
 * Flip Card — tween-ui 호환 (같은 경로·같은 props)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/flip-card --overwrite
 */
import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export interface FlipCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  features?: string[];
  href?: string;
  ctaText?: string;
  flipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

export default function FlipCard({
  title,
  eyebrow,
  subtitle,
  description,
  image,
  imageAlt,
  features = [],
  href,
  ctaText = 'Learn more',
  flipped: controlled,
  onFlippedChange,
  className,
  ...rest
}: FlipCardProps) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [internal, setInternal] = useState(false);
  const flipped = controlled ?? internal;

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const items = back.current?.querySelectorAll('[data-stagger]') ?? [];
      tl.current = gsap
        .timeline({ paused: true })
        .to(inner.current, { rotationY: 180, duration: reduce ? 0 : 0.9, ease: 'power3.inOut' }, 0)
        .fromTo(
          items,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: reduce ? 0 : 0.5, stagger: reduce ? 0 : 0.06, ease: 'power2.out' },
          reduce ? 0 : 0.45,
        );
    },
    { scope: root },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (flipped) tl.current.play();
    else tl.current.reverse();
  }, [flipped]);

  const set = (v: boolean) => {
    if (controlled !== undefined) return;
    setInternal(v);
    onFlippedChange?.(v);
  };
  const canHover = () => window.matchMedia('(hover: hover)').matches;

  return (
    <div
      ref={root}
      tabIndex={0}
      className={cn('group relative aspect-[4/5] w-full cursor-pointer select-none [perspective:1400px]', className)}
      onMouseEnter={() => canHover() && set(true)}
      onMouseLeave={() => canHover() && set(false)}
      onFocus={() => canHover() && set(true)}
      onBlur={() => canHover() && set(false)}
      onClick={() => !canHover() && set(!flipped)}
      {...rest}
    >
      <div ref={inner} className="relative h-full w-full [transform-style:preserve-3d]">
        {/* front */}
        <div className="absolute inset-0 overflow-hidden border border-white/80 bg-ink [backface-visibility:hidden]">
          {image && (
            <img
              src={image}
              alt={imageAlt ?? title}
              className="absolute inset-0 h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          )}
          {/* 필름 그레인 — 사진 질감을 통일하고 해상도 차이를 가려준다 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/30" />
          <div className="relative flex h-full flex-col justify-between p-5">
            <span className="label">{eyebrow}</span>
            <div>
              <h3 className="wide text-2xl font-bold uppercase leading-none tracking-tight xl:text-3xl">{title}</h3>
              {subtitle && <p className="mt-2 text-sm text-white/80">{subtitle}</p>}
            </div>
          </div>
        </div>
        {/* back */}
        <div
          ref={back}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-white/80 bg-gradient-to-br from-[#4e39a8] via-[#755bd1] to-[#a95ea3] p-5 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <div>
            <span data-stagger className="label block">
              {eyebrow}
            </span>
            <h3 data-stagger className="wide mt-3 text-2xl font-bold uppercase leading-none xl:text-3xl">
              {title}
            </h3>
            {description && (
              <p data-stagger className="mt-4 font-kr text-[15px] leading-relaxed text-white/90">
                {description}
              </p>
            )}
          </div>
          <div>
            <ul className="mb-5 space-y-1.5">
              {features.map((f) => (
                <li data-stagger key={f} className="flex items-center gap-2 border-t border-white/30 pt-1.5 text-sm">
                  <span aria-hidden>✦</span>
                  {f}
                </li>
              ))}
            </ul>
            {href && (
              <a
                data-stagger
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="label inline-flex border border-white px-3 py-2 transition-colors hover:bg-white hover:text-[#4e39a8]"
              >
                {ctaText} ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
