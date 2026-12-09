import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn, prefersReducedMotion } from '@/lib/utils';

/** 화면 아래에서 올라오는 글리터 별빛(기본) 또는 탄산 버블. 화면 밖·백그라운드 탭에서는 멈춘다. */
export default function FizzCanvas({
  className,
  density = 70,
  variant = 'glitter',
}: {
  className?: string;
  density?: number;
  variant?: 'glitter' | 'fizz';
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio, 2);
    let w = 0;
    let h = 0;
    type B = { x: number; y: number; r: number; v: number; wob: number; ph: number; hue: number; star: boolean };
    let bs: B[] = [];
    const mk = (y?: number): B => ({
      x: Math.random() * w,
      y: y ?? h + 20,
      r: variant === 'glitter' ? 1.2 + Math.random() ** 2.2 * 10 : 1 + Math.random() ** 2.4 * 14,
      v: variant === 'glitter' ? 12 + Math.random() * 34 : 20 + Math.random() * 60,
      wob: 6 + Math.random() * 20,
      ph: Math.random() * 6.28,
      hue:
        variant === 'glitter'
          ? Math.random() < 0.55
            ? 258
            : Math.random() < 0.7
              ? 205
              : 318
          : Math.random() < 0.7
            ? 335
            : 200,
      star: variant === 'glitter' && Math.random() < 0.42,
    });
    const resize = () => {
      const p = cv.parentElement!;
      w = p.clientWidth;
      h = p.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bs = Array.from({ length: density }, () => mk(Math.random() * h));
      draw(0, 0);
    };
    const draw = (dt: number, t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of bs) {
        b.y -= b.v * dt * (1 + b.r / 14);
        if (b.y < -30) Object.assign(b, mk());
        const x = b.x + Math.sin(t * 1.4 + b.ph) * b.wob;
        if (b.star) {
          const s = b.r * (0.75 + Math.sin(t * 2.8 + b.ph) * 0.35);
          const alpha = 0.45 + Math.sin(t * 2.4 + b.ph) * 0.4;
          ctx.fillStyle = `hsla(${b.hue},100%,92%,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(x, b.y - s);
          ctx.lineTo(x + s * 0.2, b.y - s * 0.2);
          ctx.lineTo(x + s, b.y);
          ctx.lineTo(x + s * 0.2, b.y + s * 0.2);
          ctx.lineTo(x, b.y + s);
          ctx.lineTo(x - s * 0.2, b.y + s * 0.2);
          ctx.lineTo(x - s, b.y);
          ctx.lineTo(x - s * 0.2, b.y - s * 0.2);
          ctx.closePath();
          ctx.fill();
        } else {
          const g = ctx.createRadialGradient(x - b.r * 0.35, b.y - b.r * 0.35, 0, x, b.y, b.r);
          g.addColorStop(0, 'rgba(255,255,255,0.85)');
          g.addColorStop(0.3, `hsla(${b.hue},100%,85%,0.16)`);
          g.addColorStop(0.9, `hsla(${b.hue},100%,80%,0.08)`);
          g.addColorStop(1, `hsla(${b.hue},100%,92%,0.5)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv.parentElement!);
    if (prefersReducedMotion()) return () => ro.disconnect();

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const tick = (time: number, delta: number) => {
      if (visible && !document.hidden) draw(Math.min(delta, 50) / 1000, time);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
    };
  }, [density, variant]);

  return <canvas ref={ref} aria-hidden className={cn('pointer-events-none absolute inset-0', className)} />;
}
