import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { art } from '@/lib/art';
import { ALBUM } from '@/data';
import { BrandMark } from './BrandMark';
import { prefersReducedMotion } from '@/lib/utils';

/* ───────────────── Loader: 글리터 엠블럼 인트로 ───────────────── */
export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onDone();
        gsap.set(root.current, { display: 'none' });
        return;
      }
      const counter = { v: 0 };
      gsap
        .timeline({ onComplete: () => gsap.set(root.current, { display: 'none' }) })
        .to(counter, {
          v: 100,
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => num.current && (num.current.textContent = String(Math.round(counter.v)).padStart(3, '0')),
        })
        .to('[data-loader-mark]', { scale: 1.25, rotate: -10, duration: 0.25, ease: 'back.in(2.2)' }, '-=0.1')
        .to('[data-loader-mark]', { scale: 0.4, autoAlpha: 0, duration: 0.22, ease: 'power2.in' })
        .add(onDone, '-=0.05')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '<');
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink">
      <span data-loader-mark className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(197,180,255,0.4)_0%,rgba(197,180,255,0)_70%)]"
        />
        <BrandMark className="relative h-16 w-16" />
      </span>
      <div className="flex items-baseline gap-3">
        <span ref={num} className="wide text-6xl font-bold tabular-nums">
          000
        </span>
        <span className="label text-white/50">glitter—</span>
      </div>
      <span className="label text-white/40">Since A-TEENs · {ALBUM.title}</span>
    </div>
  );
}

/* ───────────────── Custom cursor ───────────────── */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e: PointerEvent) => {
      xd(e.clientX);
      yd(e.clientY);
      xr(e.clientX);
      yr(e.clientY);
      const hot = (e.target as HTMLElement).closest('a,button,[tabindex="0"],input');
      gsap.to(ring.current, { scale: hot ? 1.9 : 1, duration: 0.3 });
    };
    window.addEventListener('pointermove', move);
    document.documentElement.classList.add('has-cursor');
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[90] -ml-1 -mt-1 h-2 w-2 rounded-full bg-glitter mix-blend-screen" />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-4 -mt-4 h-8 w-8 rounded-full border border-white/70 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.5),transparent_45%)] mix-blend-difference"
      />
    </>
  );
}

/* ───────────────── 우하단 NEW RELEASE 토스트 (DENMU) ───────────────── */
export function ReleaseToast({ show }: { show: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [closed, setClosed] = useState(false);
  const thumb = useRef(art({ title: '', palette: 'cherry', w: 200, h: 140, big: '🍒' }));

  const [away, setAway] = useState(false);

  useEffect(() => {
    if (!show || closed) return;
    gsap.fromTo(ref.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 1.2, ease: 'expo.out' });
  }, [show, closed]);

  // 앨범 섹션에 도달하면 (이미 목적지에 왔으니) 토스트를 숨긴다
  useEffect(() => {
    const target = document.getElementById('album');
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const wasAway = useRef(false);
  useEffect(() => {
    if (!ref.current || !show || (!away && !wasAway.current)) return;
    wasAway.current = away;
    gsap.to(ref.current, { overwrite: true, y: away ? 40 : 0, autoAlpha: away ? 0 : 1, duration: 0.5, ease: 'power3.out' });
  }, [away, show]);

  if (closed) return null;
  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-50 flex items-stretch gap-3 rounded-sm bg-[#2a2427]/90 p-2 opacity-0 backdrop-blur md:bottom-6 md:right-6">
      <a href="#album" className="flex items-stretch gap-3">
        <img src={ALBUM.cover ?? thumb.current} alt="" className="h-14 w-20 object-cover object-[50%_20%]" />
        <span className="flex flex-col justify-center pr-6 text-[11px] font-semibold uppercase leading-tight">
          <span>New release</span>
          <span>{ALBUM.title}</span>
          <span className="text-white/60">{ALBUM.kind}</span>
          <span aria-hidden>↓</span>
        </span>
      </a>
      <button
        type="button"
        aria-label="닫기"
        onClick={() => setClosed(true)}
        className="absolute right-1.5 top-1 text-xs text-white/50 hover:text-white"
      >
        ✕
      </button>
    </div>
  );
}

/* ───────────────── 모달 (뉴스 상세) ───────────────── */
export function Modal({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const reduce = prefersReducedMotion();
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: reduce ? 0 : 0.3 });
    gsap.fromTo(panel.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: reduce ? 0 : 0.6, ease: 'expo.out' });
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center" onClick={onClose}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto border border-white/30 bg-ink p-6 outline-none md:p-10"
      >
        <button type="button" onClick={onClose} className="label absolute right-4 top-4 text-white/60 hover:text-white">
          Close ✕
        </button>
        {children}
      </div>
    </div>
  );
}
