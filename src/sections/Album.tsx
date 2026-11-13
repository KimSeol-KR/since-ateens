import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Bottle from '@/components/Bottle';
import { Cherry, Frame, SectionHead } from '@/components/Layout';
import ImageFanSlider from '@/components/tweenui/image-fan-slider';
import NumberCounter from '@/components/tweenui/number-counter';
import RollLink from '@/components/RollLink';
import VoiceSamplePlayer from '@/components/tweenui/voice-sample-player';
import { ALBUM, GALLERY, GROUP, STATS } from '@/data';
import { cherryIcon } from '@/lib/art';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function AlbumCover() {
  if (ALBUM.cover) return <img src={ALBUM.cover} alt={`${ALBUM.title} 앨범 커버`} className="h-full w-full object-cover" />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#ffd3e8_0%,#ff7fb4_28%,#2b6cff_70%,#0b1440_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.55),transparent_35%)]" />
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          className="absolute rounded-full border border-white/70 bg-white/10"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            width: `${8 + ((i * 13) % 40)}px`,
            height: `${8 + ((i * 13) % 40)}px`,
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <Bottle className="h-[82%] w-auto drop-shadow-[0_20px_40px_rgba(30,0,40,0.5)]" />
      </div>
      <p className="absolute left-1/2 top-[8%] -translate-x-1/2 whitespace-nowrap font-serif text-[clamp(2.5rem,7vw,6rem)] italic leading-none text-white [text-shadow:0_4px_30px_rgba(255,45,111,0.6)]">
        Cherry Coke
      </p>
      <span className="label absolute right-4 top-4 text-white/80">{GROUP.stylized}</span>
    </div>
  );
}

export default function Album() {
  const root = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const day = useMemo(() => Math.max(1, Math.floor((Date.now() - new Date(GROUP.debut).getTime()) / 86_400_000) + 1), []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // 카드가 아래에서 마스크를 벗기며 올라온다
      gsap.utils.toArray<HTMLElement>('[data-card]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.3,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        );
        const img = el.querySelector('[data-parallax]');
        if (img)
          gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } });
      });
      gsap.from('[data-rise]', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-rise]', start: 'top 85%' },
      });
    },
    { scope: root },
  );

  return (
    <section id="album" ref={root} className="relative">
      <SectionHead index="01" title="Discography" kr="디스코그래피" right={`${ALBUM.tracks.length} tracks · out now`} />

      <Frame className="relative z-[2] gap-y-10">
        {/* 대형 앨범 카드 */}
        <article data-card className="group relative col-span-2 aspect-[4/5] overflow-hidden md:col-span-4 md:aspect-[16/11]">
          <div data-parallax className="absolute inset-0">
            <AlbumCover />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 md:p-6">
            <h2 className="text-4xl font-medium tracking-tight md:text-5xl">{ALBUM.title}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="label">{ALBUM.code}</span>
              <span className="chip">{ALBUM.kind}</span>
              <span className="chip">{ALBUM.release}</span>
            </div>
          </div>
        </article>

        {/* 트랙리스트 */}
        <div className="col-span-2 flex flex-col gap-6 md:col-start-5 md:mt-[22vh] md:pl-4">
          <div data-rise>
            <span className="label text-white/50">Tracklist</span>
            <div className="mt-3 flex flex-col gap-2">
              {ALBUM.tracks.map((t) => (
                <VoiceSamplePlayer
                  key={t.no}
                  name={`${t.no}  ${t.title}`}
                  description={t.note}
                  src={t.src}
                  avatar={ALBUM.cover ?? cherryIcon}
                  avatarAlt=""
                  playing={playing === t.no}
                  onPlayingChange={(p) => setPlaying(p ? t.no : null)}
                />
              ))}
            </div>
            <p className="mt-2 text-[11px] text-white/40">* 음원 파일은 public/audio 에 추가하면 실제로 재생됩니다.</p>
          </div>
          <dl data-rise className="grid grid-cols-[88px_1fr] gap-y-1.5 border-t border-white/20 pt-4 text-[13px]">
            <dt className="label text-white/50">Album</dt>
            <dd>{ALBUM.credit}</dd>
            <dt className="label text-white/50">Release</dt>
            <dd>{ALBUM.releaseFull}</dd>
            <dt className="label text-white/50">Title</dt>
            <dd>{ALBUM.tracks[0].title}</dd>
          </dl>
          <p data-rise className="font-kr text-[15px] leading-relaxed text-white/75">
            {ALBUM.blurb}
          </p>
        </div>
      </Frame>

      {/* 숫자 카운터 */}
      <Frame className="relative z-[2] mt-24 md:mt-32">
        <div className="col-span-2 mb-8 md:col-span-2 md:mb-0">
          <Cherry className="h-8 w-8 text-cherry" />
          <p className="label mt-3 text-white/50">Since debut</p>
        </div>
        {[...STATS.slice(0, 3), { value: day, label: 'Days since debut', suffix: '', prefix: 'D+' }].map((s, i) => (
          <div key={s.label} className={i % 2 ? 'mb-8 pl-2 md:mb-0' : 'mb-8 md:mb-0 md:pl-2'}>
            <p className="wide flex items-baseline text-6xl font-bold leading-none md:text-7xl">
              {'prefix' in s && <span className="mr-1 text-3xl text-cherry">{s.prefix}</span>}
              <NumberCounter value={s.value} delay={i * 0.12} format={{ minimumIntegerDigits: 2 }} />
            </p>
            <p className="label mt-3 text-white/60">{s.label}</p>
          </div>
        ))}
      </Frame>

      {/* 컨셉 갤러리 */}
      <Frame className="relative z-[2] mt-16 items-center md:mt-20">
        <div className="col-span-2 md:pr-6">
          <span className="label text-white/50">Concept photo</span>
          <h3 className="condensed mt-3 text-5xl font-semibold uppercase leading-[0.95]">
            Black,
            <br />
            White,
            <br />
            <span className="text-bubble">Cherry.</span>
          </h3>
          <p className="mt-4 font-kr text-[15px] leading-relaxed text-white/70">
            블랙 스테이지와 화이트 스테이지, 그리고 체리빛 티저까지. 마우스를 올리면 멈추고, 카드를 누르면 해당 컷으로 넘어갑니다.
          </p>
        </div>
        <div className="col-span-2 md:col-span-4">
          <ImageFanSlider images={GALLERY} interval={2.8} className="h-[440px] md:h-[560px]" />
        </div>
      </Frame>

      <div className="relative z-[2] mt-16 flex justify-center">
        <RollLink
          href={GROUP.instagram}
          target="_blank"
          rel="noreferrer"
          className="border border-white px-4 py-3 text-[12px] font-medium uppercase transition-colors hover:bg-white hover:text-ink"
        >
          View all on Instagram
        </RollLink>
      </div>
    </section>
  );
}
