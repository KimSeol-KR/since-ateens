/**
 * Image Fan Slider — tween-ui 호환 (같은 경로·같은 props, 순수 CSS 트랜지션)
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/image-fan-slider --overwrite
 */
import { useEffect, useState, type HTMLAttributes } from 'react';
import { cn, prefersReducedMotion } from '@/lib/utils';

export interface ImageFanSliderProps extends HTMLAttributes<HTMLDivElement> {
  images: { src: string; alt: string }[];
  interval?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
}

export default function ImageFanSlider({
  images,
  interval = 2.5,
  direction = 'left',
  pauseOnHover = true,
  className,
  ...rest
}: ImageFanSliderProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = images.length;

  useEffect(() => {
    if (paused || prefersReducedMotion() || n < 2) return;
    const id = window.setInterval(
      () => setActive((a) => (a + (direction === 'left' ? 1 : -1) + n) % n),
      interval * 1000,
    );
    return () => window.clearInterval(id);
  }, [paused, interval, direction, n]);

  return (
    <div
      className={cn('relative h-[420px] w-full overflow-hidden', className)}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      {...rest}
    >
      {images.map((img, i) => {
        let off = i - active;
        if (off > n / 2) off -= n;
        if (off < -n / 2) off += n;
        const abs = Math.abs(off);
        const hidden = abs > 2;
        return (
          <button
            key={img.src + i}
            type="button"
            aria-label={img.alt}
            onClick={() => setActive(i)}
            className="absolute left-1/2 top-1/2 aspect-[4/5] h-[78%] origin-bottom overflow-hidden border border-white/70 bg-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate(-50%, -50%) translateX(${off * 46}%) rotate(${off * 7}deg) scale(${1 - abs * 0.12})`,
              filter: abs === 0 ? 'none' : `blur(${abs * 2.5}px) saturate(0.8)`,
              opacity: hidden ? 0 : 1 - abs * 0.18,
              zIndex: 10 - abs,
              pointerEvents: hidden ? 'none' : 'auto',
            }}
          >
            <img src={img.src} alt={img.alt} className="h-full w-full object-cover" draggable={false} />
          </button>
        );
      })}
    </div>
  );
}
