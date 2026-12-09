import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Bottle from '@/components/Bottle';
import { BrandMark } from '@/components/BrandMark';
import { Frame, SectionHead } from '@/components/Layout';
import ImageFanSlider from '@/components/tweenui/image-fan-slider';
import NumberCounter from '@/components/tweenui/number-counter';
import RollLink from '@/components/RollLink';
import SlidingTabs from '@/components/tweenui/sliding-tabs';
import VoiceSamplePlayer from '@/components/tweenui/voice-sample-player';
import { ALBUMS, GALLERY, GROUP, STATS, type AlbumInfo } from '@/data';
import { cherryIcon } from '@/lib/art';
import { prefersReducedMotion } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function AlbumCover({ album }: { album: AlbumInfo }) {
  if (album.cover) {
    return (
      <img
        src={album.cover}
        alt={`${album.title} 앨범 컨셉 포토`}
        className="h-full w-full object-cover object-[50%_20%]"
      />
    );
  }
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
        {album.title}
      </p>
      <span className="label absolute right-4 top-4 text-white/80">{GROUP.stylized}</span>
    </div>
  );
}

const ALBUM_TABS = ALBUMS.map((a) => ({ value: a.id, label: `${a.title} · ${a.kind.split(' ')[0]}` }));

export default function Album() {
  const root = useRef<HTMLElement>(null);
  const [albumId, setAlbumId] = useState(ALBUMS[0].id);
  const [playing, setPlaying] = useState<string | null>(null);
  const album = useMemo(() => ALBUMS.find((a) => a.id === albumId) ?? ALBUMS[0], [albumId]);
  const titleTrack = album.tracks.find((t) => t.isTitle) ?? album.tracks[0];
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
      <SectionHead
        index="01"
        title="Discography"
        kr="디스코그래피"
        right={`${ALBUMS.length} releases · ${album.tracks.length} tracks`}
      />

      {/* 앨범 선택 탭 */}
      <Frame className="relative z-[2] mb-8">
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 md:col-span-6">
          <SlidingTabs
            items={ALBUM_TABS}
            value={albumId}
            onValueChange={(v) => {
              setAlbumId(v);
              setPlaying(null);
            }}
          />
          <div className="flex flex-wrap items-center gap-3">
            {album.conceptPost && (
              <a
                href={album.conceptPost}
                target="_blank"
                rel="noreferrer"
                className="label border-b border-white/50 pb-0.5 text-white/70 hover:border-bubble hover:text-bubble"
              >
                Concept photo ↗
              </a>
            )}
            {album.tracklistPost && (
              <a
                href={album.tracklistPost}
                target="_blank"
                rel="noreferrer"
                className="label border-b border-white/50 pb-0.5 text-white/70 hover:border-bubble hover:text-bubble"
              >
                Tracklist ↗
              </a>
            )}
          </div>
        </div>
      </Frame>

      <Frame className="relative z-[2] gap-y-10">
        {/* 대형 앨범 카드 */}
        <article data-card className="group relative col-span-2 aspect-[4/5] overflow-hidden md:col-span-4 md:aspect-[16/11]">
          <div data-parallax className="absolute inset-0">
            <AlbumCover album={album} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 md:p-6">
            <h2 className="text-4xl font-medium tracking-tight md:text-5xl">{album.title}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="label">{album.code}</span>
              <span className="chip">{album.kind}</span>
              <span className="chip">{album.release}</span>
            </div>
          </div>
        </article>

        {/* 트랙리스트 */}
        <div className="col-span-2 flex flex-col justify-end gap-6 md:col-start-5 md:pl-4">
          <div data-rise>
            <span className="label text-white/50">Tracklist · {album.tracks.length} tracks</span>
            <div className="mt-3 flex flex-col gap-2">
              {album.tracks.map((t) => {
                const trackKey = `${album.id}-${t.no}`;
                return (
                  <VoiceSamplePlayer
                    key={trackKey}
                    name={`${t.no}  ${t.title}`}
                    description={t.note}
                    src={t.src}
                    avatar={album.cover ?? cherryIcon}
                    avatarAlt=""
                    playing={playing === trackKey}
                    onPlayingChange={(p) => setPlaying(p ? trackKey : null)}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-white/40">* 음원 파일은 public/audio 에 추가하면 실제로 재생됩니다.</p>
          </div>
          <dl data-rise className="grid grid-cols-[88px_1fr] gap-y-1.5 border-t border-white/20 pt-4 text-[13px]">
            <dt className="label text-white/50">Album</dt>
            <dd>{album.credit}</dd>
            <dt className="label text-white/50">Release</dt>
            <dd>{album.releaseFull}</dd>
            <dt className="label text-white/50">Title</dt>
            <dd>{titleTrack.title}</dd>
          </dl>
          <p data-rise className="font-kr text-[15px] leading-relaxed text-white/75">
            {album.blurb}
          </p>
        </div>
      </Frame>

      {/* 숫자 카운터 */}
      <Frame className="relative z-[2] mt-24 md:mt-32">
        <div className="col-span-2 mb-8 md:col-span-2 md:mb-0">
          <BrandMark className="h-10 w-10 drop-shadow-[0_0_12px_rgba(197,180,255,0.65)]" />
          <p className="label mt-3 text-white/50">Since debut</p>
        </div>
        {[...STATS.slice(0, 3), { value: day, label: 'Days since debut', suffix: '', prefix: 'D+' }].map((s, i) => (
          <div key={s.label} className={i % 2 ? 'mb-8 pl-2 md:mb-0' : 'mb-8 md:mb-0 md:pl-2'}>
            <p className="wide flex items-baseline text-6xl font-bold leading-none md:text-7xl">
              {'prefix' in s && <span className="mr-1 text-3xl text-glitter">{s.prefix}</span>}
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
            Shine
            <br />
            Brighter,
            <br />
            <span className="text-glitter">Glitter.</span>
          </h3>
          <p className="mt-4 font-kr text-[15px] leading-relaxed text-white/70">
            4인 체제로 선보이는 [GLITTER] 단체·멤버별 컨셉 포토와 트랙리스트. 마우스를 올리면 멈추고, 카드를 누르면 해당 컷으로 넘어갑니다.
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
