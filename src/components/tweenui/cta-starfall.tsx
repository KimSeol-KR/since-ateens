/**
 * CTA Starfall — tween-ui 호환 (같은 경로·같은 props).
 * 원본의 바이올렛 블룸 → 체리 핑크 블룸, 별 일부를 올라가는 탄산 버블로 바꿨다.
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/cta-starfall --overwrite
 */
import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import gsap from 'gsap';
import ShinyButton from './shiny-button';
import { cn, prefersReducedMotion } from '@/lib/utils';

export interface CtaStarfallAction {
  label: string;
  onClick: () => void;
}

export interface CtaStarfallProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  description?: string;
  action?: CtaStarfallAction | null;
  starCount?: number;
  children?: ReactNode;
}

type Star = { x: number; y: number; v: number; drift: number; size: number; tw: number; bubble: boolean };

export default function CtaStarfall({
  title = 'Open the bottle',
  description = 'Unwrap the fizz you hold.',
  action = { label: 'Start', onClick: () => {} },
  starCount = 160,
  className,
  children,
  ...rest
}: CtaStarfallProps) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const el = section.current;
    if (!cv || !el) return;
    const ctx = cv.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio, 2);
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    const seed = () => {
      stars = Array.from({ length: starCount }, () => {
        const bubble = Math.random() < 0.18;
        return {
          x: Math.random() * w,
          y: Math.random() * h, // 첫 프레임부터 하늘이 가득 차도록 낙하 중간에서 시작
          v: bubble ? -(8 + Math.random() * 18) : 6 + Math.random() * 16,
          drift: (Math.random() - 0.5) * 6,
          size: bubble ? 1.5 + Math.random() * 3.5 : Math.random() < 0.85 ? 1 : 1.6,
          tw: Math.random() * Math.PI * 2,
          bubble,
        };
      });
    };
    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0);
    };
    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y += s.v * dt;
        s.x += s.drift * dt;
        s.tw += dt * 2;
        if (s.y > h + 4) s.y = -4;
        if (s.y < -8) s.y = h + 8;
        if (s.x > w) s.x = 0;
        if (s.x < 0) s.x = w;
        const a = 0.45 + Math.sin(s.tw) * 0.35;
        if (s.bubble) {
          ctx.strokeStyle = `rgba(197,180,255,${a * 0.85})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.fillRect(s.x, s.y, s.size, s.size);
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (prefersReducedMotion()) return () => window.removeEventListener('resize', resize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const tick = (_t: number, deltaMs: number) => {
      if (!visible || document.hidden) return;
      draw(Math.min(deltaMs, 50) / 1000);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [starCount]);

  return (
    <section ref={section} className={cn('relative isolate overflow-hidden bg-ink py-40', className)} {...rest}>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-8%] -z-10 h-[75%] [mask-image:linear-gradient(to_bottom,transparent,black_35%)] w-[120%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(185,164,255,0.5),rgba(127,214,255,0.14)_55%,transparent)] blur-2xl"
      />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <h2 className="condensed text-5xl font-semibold uppercase leading-[0.95] md:text-7xl">{title}</h2>
        {description && <p className="mt-6 max-w-xl font-kr text-white/70">{description}</p>}
        {action && (
          <ShinyButton className="mt-10" onClick={action.onClick}>
            {action.label}
          </ShinyButton>
        )}
        {children}
      </div>
    </section>
  );
}
