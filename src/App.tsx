import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GridLines } from '@/components/Layout';
import { Cursor, Loader, ReleaseToast } from '@/components/Overlays';
import CtaStarfall from '@/components/tweenui/cta-starfall';
import { ALBUM, GROUP, NAV } from '@/data';
import Album from '@/sections/Album';
import Footer from '@/sections/Footer';
import { Nav, Wordmark } from '@/sections/Header';
import Hero from '@/sections/Hero';
import Letter from '@/sections/Letter';
import Members from '@/sections/Members';
import News from '@/sections/News';
import Popup from '@/sections/Popup';

/** 현재 화면 중앙에 걸친 섹션을 네비게이션 활성 상태로 */
function useActiveSection() {
  const [active, setActive] = useState<string>('home');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [ready, setReady] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    // 웹폰트가 로드된 뒤 ScrollTrigger 위치 재계산
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <GridLines />
      <header className="relative z-30 bg-ink/55 backdrop-blur-md">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_50%_100%,rgba(185,164,255,0.18),transparent_70%)]"
        />
        <Wordmark ready={ready} />
      </header>
      <Nav active={active} />
      <main>
        <Hero ready={ready} />
        <Album />
        <Members />
        <Letter />
        <News />
        <Popup />
        <CtaStarfall
          className="z-[3]"
          starCount={220}
          title={
            <>
              Fans or friends,
              <br />
              select your light and
              <br />
              <span className="text-glitter">let’s shine brighter</span>
            </>
          }
          description="어제보다 더 눈부시게 빛날 신스에이틴즈의 새로운 시작을 함께 응원해 주세요! ✨"
          action={{ label: `Listen to ${ALBUM.title}`, onClick: () => document.getElementById('album')?.scrollIntoView({ behavior: 'smooth' }) }}
        >
          <a href={GROUP.instagram} target="_blank" rel="noreferrer" className="label mt-5 text-white/60 hover:text-white">
            or follow {GROUP.handle} ↗
          </a>
        </CtaStarfall>
      </main>
      <Footer />
      <ReleaseToast show={ready} />
    </>
  );
}
