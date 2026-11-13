import { useEffect, useMemo, useState } from 'react';
import FizzCanvas from '@/components/FizzCanvas';
import { Frame, SectionHead } from '@/components/Layout';
import FaqAccordion from '@/components/tweenui/faq-accordion';
import { POPUP } from '@/data';
import { cn, pad } from '@/lib/utils';

type Status = { kind: 'soon' | 'open' | 'closed' | 'ended'; target?: number };

/** 팝업 운영 상태를 한국 시간 기준으로 실시간 계산 */
function useStatus(): [Status, number] {
  const windows = useMemo(() => {
    const out: [number, number][] = [];
    const d = new Date(`${POPUP.start}T00:00:00+09:00`);
    const end = new Date(`${POPUP.end}T00:00:00+09:00`);
    while (d <= end) {
      const ymd = new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 10);
      out.push([
        new Date(`${ymd}T${pad(POPUP.openHour)}:00:00+09:00`).getTime(),
        new Date(`${ymd}T${pad(POPUP.closeHour)}:00:00+09:00`).getTime(),
      ]);
      d.setTime(d.getTime() + 86_400_000);
    }
    return out;
  }, []);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status: Status = (() => {
    if (now < windows[0][0]) return { kind: 'soon', target: windows[0][0] };
    for (let i = 0; i < windows.length; i++) {
      const [o, c] = windows[i];
      if (now >= o && now < c) return { kind: 'open', target: c };
      if (now < o) return { kind: 'closed', target: o };
    }
    return { kind: 'ended' };
  })();
  return [status, now];
}

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  return `${d ? `${d}D ` : ''}${pad((s % 86400) / 3600)}:${pad((s % 3600) / 60)}:${pad(s % 60)}`;
}

const LABEL: Record<Status['kind'], [string, string]> = {
  soon: ['Opening soon', 'Opens in'],
  open: ['Open now', 'Closes in'],
  closed: ['Closed for today', 'Opens in'],
  ended: ['Pop-up ended', 'Thank you'],
};

export default function Popup() {
  const [status, now] = useStatus();
  const [title, sub] = LABEL[status.kind];

  return (
    <section id="popup" className="relative isolate overflow-hidden pb-32">
      <SectionHead index="05" title="Pop-up store" kr="팝업 이벤트" right={POPUP.dateLabel} />
      <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_80%,transparent)]">
        <div className="absolute inset-x-0 top-1/4 h-[80%] bg-[radial-gradient(60%_50%_at_25%_40%,rgba(255,45,111,0.35),transparent),radial-gradient(40%_40%_at_80%_70%,rgba(127,214,255,0.18),transparent)]" />
        <FizzCanvas density={55} />
      </div>

      <Frame className="relative z-[2] gap-y-12">
        <div className="col-span-2 md:col-span-3 md:pr-10">
          {/* 실시간 상태 배지 */}
          <div
            className={cn(
              'inline-flex items-center gap-3 rounded-full border px-4 py-2',
              status.kind === 'open' ? 'border-cherry bg-cherry/15' : 'border-white/30',
            )}
            role="status"
          >
            <span className="relative flex h-2.5 w-2.5">
              {status.kind === 'open' && <span className="absolute inset-0 animate-ping rounded-full bg-cherry" />}
              <span className={cn('relative h-2.5 w-2.5 rounded-full', status.kind === 'open' ? 'bg-cherry' : status.kind === 'ended' ? 'bg-white/30' : 'bg-fizz')} />
            </span>
            <span className="label">{title}</span>
            {status.target && (
              <span className="label tabular-nums text-white/60">
                {sub} {fmt(status.target - now)}
              </span>
            )}
          </div>

          <h2 className="condensed mt-8 text-[15vw] font-bold uppercase leading-[0.86] md:text-[7.4vw]">
            Cherry Coke
            <br />
            <span className="chrome-text">Sweet Studio</span>
          </h2>
          <p className="mt-6 max-w-lg font-kr text-[15px] leading-relaxed text-white/75">
            눈부신 핑크빛 거품과 달콤한 체리 향이 가득한 곳. 첫 번째 미니앨범 [Cherry Coke] 발매 기념 팝업 이벤트에 여러분을 초대합니다. 💖
          </p>

          <dl className="mt-10 grid grid-cols-1 border-t border-white/25 sm:grid-cols-3">
            {[
              ['Date', POPUP.dateLabel],
              ['Hours', POPUP.hoursLabel],
              ['Location', POPUP.location],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-white/25 py-4 sm:border-b-0 sm:pr-4">
                <dt className="label text-white/50">{k}</dt>
                <dd className="mt-1.5 font-kr text-[14px] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-2 md:col-span-3 md:col-start-4 md:pl-6 md:pt-16">
          <span className="label text-white/50">FAQ</span>
          <FaqAccordion items={POPUP.faq} className="mt-4" />
        </div>
      </Frame>
    </section>
  );
}
