import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BrandMark } from '@/components/BrandMark';
import { CLOCKS, GROUP, NAV, POPUP } from '@/data';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Clocks() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div>
      <svg viewBox="0 0 24 24" className="mb-2 h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2c3 3.2 3 16.8 0 20M12 2c-3 3.2-3 16.8 0 20" />
      </svg>
      <ul className="grid grid-cols-[1fr_auto] gap-x-10 gap-y-0.5">
        {CLOCKS.map((c) => (
          <li key={c.city} className="contents">
            <span className="label">{c.city}</span>
            <span className="label tabular-nums">
              {now.toLocaleTimeString('en-US', { timeZone: c.tz, hour: 'numeric', minute: '2-digit' })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState('error');
    setState('done');
  };
  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <p className="label mb-2 text-center">Join the glitter club for the latest news</p>
      {state === 'done' ? (
        <p className="border border-white/80 px-3 py-3 text-center text-[13px]" role="status">
          ✨ 구독 신청이 접수되었습니다 — {email}
          <span className="block text-[11px] text-white/50">(포트폴리오 데모: 실제로 발송되지 않습니다)</span>
        </p>
      ) : (
        <div className="flex border border-white/80">
          <label htmlFor="nl-email" className="sr-only">
            이메일
          </label>
          <input
            id="nl-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setState('idle');
            }}
            placeholder="YOUR EMAIL"
            aria-invalid={state === 'error'}
            className="label min-w-0 flex-1 bg-transparent px-3 py-3 outline-none placeholder:text-white/60"
          />
          <button type="submit" className="label border-l border-white/80 px-5 hover:bg-white hover:text-ink">
            Subscribe
          </button>
        </div>
      )}
      {state === 'error' && <p className="mt-2 text-center text-[12px] text-bubble">이메일 주소를 다시 확인해 주세요.</p>}
    </form>
  );
}

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('[data-fw]', {
        yPercent: 100,
        stagger: 0.06,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: mark.current, start: 'top 85%' },
      });
      const ry = gsap.quickTo(mark.current, 'rotationY', { duration: 1.2, ease: 'power3' });
      const rx = gsap.quickTo(mark.current, 'rotationX', { duration: 1.2, ease: 'power3' });
      const move = (e: PointerEvent) => {
        ry((e.clientX / window.innerWidth - 0.5) * 22);
        rx(-(e.clientY / window.innerHeight - 0.5) * 14);
      };
      const el = root.current!;
      el.addEventListener('pointermove', move);
      return () => el.removeEventListener('pointermove', move);
    },
    { scope: root },
  );

  return (
    <footer id="contact" ref={root} className="relative z-[3] flex min-h-[100svh] flex-col justify-between overflow-hidden border-t border-white/15 bg-ink px-4 pb-6 pt-10 md:px-10">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-30%] h-[70%] bg-[radial-gradient(50%_50%_at_50%_100%,rgba(185,164,255,0.34),transparent)]" />

      <div className="relative flex justify-between gap-6">
        <ul className="space-y-0.5">
          {NAV.slice(1).map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="label hover:text-bubble">
                {n.label}
              </a>
            </li>
          ))}
          <li className="label pt-2 text-white/40">© 2026 {GROUP.name}</li>
        </ul>
        <ul className="space-y-0.5 text-right">
          <li>
            <a href={GROUP.instagram} target="_blank" rel="noreferrer" className="label hover:text-bubble">
              ↗ Instagram {GROUP.handle}
            </a>
          </li>
          <li className="label text-white/40">#신스에이틴즈 #GLITTER #CherryCoke</li>
        </ul>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-16 [perspective:1000px]">
        <div ref={mark} className="flex flex-col items-center">
          <div className="flex items-center gap-[2vw] overflow-hidden">
            {['Since', 'A–Teens'].map((w, i) => (
              <span key={w} className="flex items-center gap-[2vw]">
                <span data-fw className="wide chrome-text inline-block text-[9vw] font-extrabold uppercase leading-none md:text-[6.5vw]">
                  {w}
                </span>
                {i === 0 && (
                  <span data-fw className="inline-flex items-center justify-center">
                    <BrandMark className="h-[7vw] w-[7vw] drop-shadow-[0_0_20px_rgba(197,180,255,0.8)] md:h-[5.4vw] md:w-[5.4vw]" />
                  </span>
                )}
              </span>
            ))}
          </div>
          <span className="mt-4 font-kr text-sm tracking-[0.6em] text-white/60">{GROUP.nameKr}</span>
        </div>
      </div>

      <div className="relative grid grid-cols-1 items-end gap-8 md:grid-cols-3">
        <Clocks />
        <div className="flex justify-center">
          <Newsletter />
        </div>
        <div className="text-left md:text-right">
          <p className="label">{POPUP.name}</p>
          <p className="label font-kr text-white/60">상세 주소 추후 공지</p>
          <p className="label mt-2 text-white/40">Fictional concept group · frontend portfolio</p>
        </div>
      </div>
    </footer>
  );
}
