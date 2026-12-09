/**
 * Voice Sample Player — tween-ui 호환 (같은 경로·같은 props). 파형 색만 체리 핑크로.
 * 공식 버전으로 교체: npx shadcn@latest add @tween-ui/voice-sample-player --overwrite
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn, prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

export interface VoiceSamplePlayerProps {
  name: string;
  description?: string;
  avatar?: string;
  avatarAlt?: string;
  src?: string;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  className?: string;
}

const BARS = 32;

export default function VoiceSamplePlayer({
  name,
  description,
  avatar,
  avatarAlt,
  src,
  playing: controlled,
  defaultPlaying = false,
  onPlayingChange,
  className,
}: VoiceSamplePlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const loop = useRef<gsap.core.Tween | null>(null);
  const [internal, setInternal] = useState(defaultPlaying);
  const playing = controlled ?? internal;

  const set = (v: boolean) => {
    if (controlled === undefined) setInternal(v);
    onPlayingChange?.(v);
  };

  useEffect(() => {
    if (!src) return;
    const a = new Audio(src);
    a.preload = 'none';
    a.addEventListener('ended', () => set(false));
    audio.current = a;
    return () => {
      a.pause();
      audio.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const bars = wave.current?.children ?? [];
      const d = reduce ? 0 : 0.45;
      if (playing) {
        audio.current?.play().catch(() => {
          /* 파일이 없거나 재생 차단 — 애니메이션만 유지 */
        });
        gsap.to(label.current, { yPercent: -120, opacity: 0, duration: d, ease: 'power3.in' });
        gsap.fromTo(wave.current, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: d, delay: d * 0.6, ease: 'power3.out' });
        if (!reduce) {
          loop.current?.kill();
          loop.current = gsap.to(bars, {
            scaleY: () => 0.15 + Math.random() * 0.85,
            duration: 0.18,
            ease: 'sine.inOut',
            stagger: { each: 0.02, repeat: -1, yoyo: true, from: 'random' },
            repeatRefresh: true,
          });
        }
      } else {
        audio.current?.pause();
        loop.current?.kill();
        gsap.to(bars, { scaleY: 0.25, duration: 0.3 });
        gsap.to(wave.current, { yPercent: 120, opacity: 0, duration: d * 0.8, ease: 'power3.in' });
        gsap.to(label.current, { yPercent: 0, opacity: 1, duration: d, delay: d * 0.4, ease: 'power3.out' });
      }
    },
    { scope: root, dependencies: [playing] },
  );

  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      ref={root}
      className={cn('flex w-full items-center gap-3 rounded-full border border-white/25 bg-white/[0.03] p-2 pr-2.5', className)}
    >
      <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-glitter-deep text-sm font-semibold">
        {avatar ? <img src={avatar} alt={avatarAlt ?? name} className="h-full w-full object-cover object-[50%_20%]" /> : initials}
      </div>
      <div className="relative h-11 min-w-0 flex-1 overflow-hidden">
        <div ref={label} className="absolute inset-0 flex flex-col justify-center">
          <span className="truncate text-[15px] font-medium leading-tight">{name}</span>
          {description && <span className="truncate text-xs text-white/55">{description}</span>}
        </div>
        <div ref={wave} aria-hidden className="absolute inset-0 flex items-center gap-[3px] opacity-0">
          {Array.from({ length: BARS }, (_, i) => (
            <span
              key={i}
              className="h-7 flex-1 origin-center scale-y-[0.25] rounded-full bg-gradient-to-t from-glitter-deep via-glitter to-prism"
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={playing}
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={() => set(!playing)}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          {playing ? (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          ) : (
            <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10-6.5a.5.5 0 0 0 0-.84l-10-6.5A.5.5 0 0 0 8 5.5Z" />
          )}
        </svg>
      </button>
    </div>
  );
}
