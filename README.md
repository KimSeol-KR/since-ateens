# SINCE A-TEENs — Official Site (Frontend Portfolio)

가상 걸그룹 **SINCE A-TEENs(신스에이틴즈)** 의 공식 웹사이트 컨셉.
콘텐츠는 [@since_ateens_official](https://www.instagram.com/since_ateens_official/) 게시물(작자 승인)을 바탕으로 했고,
레이아웃·무드는 [DENMU](https://denmu.com) 의 6컬럼 그리드 구조를 레퍼런스로 했습니다.

> 실제 존재하는 그룹이 아닌 포트폴리오용 가상 프로젝트입니다.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP 3 (ScrollTrigger, SplitText) + `@gsap/react`
- Number Flow (`@number-flow/react`)
- 모션 컴포넌트: [Tween UI](https://tween-ui.vercel.app/) API 기준

## 실행

```bash
npm install
npm run dev            # 개발 서버
npm run build          # 정적 빌드 → dist/ (Vercel·Netlify 배포용)
npm run build:single   # 단일 HTML 파일 빌드 → dist-single/index.html (공유용 미리보기)
```

## 페이지 구성 (DENMU 구조 매핑)

| DENMU | SINCE A-TEENs | 주요 모션 |
|---|---|---|
| 상단 대형 워드마크 `DEN 電 MU 夢` | `SINCE 🍒 A–TEENS` 크롬 워드마크 | 단어별 3D 라이즈 인트로 |
| 6컬럼 네비 + 활성 칸 반전 | 같은 구조, 스크롤 위치에 따라 활성 칸 자동 이동 | Text Roll Button |
| 히어로 3D 로고 + 미션 문구 | 체리콕 병 일러스트 + 탄산 버블 캔버스 + 미션 문구 | Morphing Text, 마우스 패럴랙스, 줄 단위 스크롤 하이라이트 |
| 우하단 NEW RELEASE 토스트 | `NEW RELEASE / CHERRY COKE` (앨범 섹션 도달 시 자동 숨김) | — |
| 포트폴리오 카드 (코드·장르·날짜 칩) | 앨범 카드 + 트랙리스트 + 숫자 카운터 + 컨셉 갤러리 | Voice Sample Player, Number Counter, Image Fan Slider |
| — | 멤버 3인 (계단식 배치) | Flip Card |
| — | 초대장 (티저 포스터 문구) | 스크롤 슬라이드 아웃 + 3D 틸트 |
| LATEST NEWS (컬럼 엇갈림 배치) | 인스타 게시물 기반 뉴스 + 카테고리 필터 + 상세 모달 | Sliding Tabs |
| — | 팝업스토어 (한국시간 기준 실시간 OPEN/CLOSED 카운트다운) | FAQ Accordion |
| CTA (영상 배경) | 별·버블이 떨어지고 올라가는 CTA | CTA Starfall |
| 푸터 (월드 클락·뉴스레터·주소) | 서울/도쿄/LA/파리 실시간 시계, 이메일 검증 뉴스레터 | 워드마크 라이즈 + 마우스 틸트 |

그 밖에: 인트로 로더(000→100), 커스텀 커서, `prefers-reduced-motion` 대응(모든 모션 정지/즉시 표시), 모바일 반응형.

## Tween UI 컴포넌트

`src/components/tweenui/` 의 파일들은 Tween UI 공식 문서의 **파일 경로·import·props와 동일하게** 작성했습니다.
작업 환경에서 Tween UI 레지스트리 원본 소스를 받아올 수 없어, 문서에 명시된 동작(GSAP·SplitText·ScrollTrigger·Number Flow)을 기준으로 구현했고
색상만 브랜드 컬러(체리 핑크)에 맞췄습니다. 원본으로 교체하려면 프로젝트 루트에서:

```bash
npx shadcn@latest add @tween-ui/text-roll-button @tween-ui/number-counter @tween-ui/flip-card \
  @tween-ui/image-fan-slider @tween-ui/sliding-tabs @tween-ui/faq-accordion \
  @tween-ui/voice-sample-player @tween-ui/morphing-text @tween-ui/cta-starfall --overwrite
```

`components.json` 에 `@tween-ui` 레지스트리가 이미 등록돼 있습니다. 교체 후에는 원본의 기본 색(라임/바이올렛)을 체리 핑크로 다시 바꿔 주세요.
(커스텀 prop은 쓰지 않았으므로 페이지 코드는 수정할 필요가 없습니다.)

## 콘텐츠 수정

모든 텍스트·날짜·멤버 정보는 **`src/data.ts`** 한 파일에 있습니다.

- **사진**: 멤버 사진은 `src/assets/members/` 에 있고 `data.ts` 에서 import 합니다. 앨범 커버·컨셉 갤러리는 아직 생성형 플레이스홀더라, 같은 방식으로 `src/assets/` 에 넣고 `ALBUM.cover`, `GALLERY[].src` 에 연결하면 교체됩니다.
- **음원**: `public/audio/cherry-coke.mp3` 를 넣고 `ALBUM.tracks[].src` 를 채우면 플레이어가 실제로 재생됩니다. (없으면 파형 애니메이션만 동작)
- **멤버 소개 문구**는 게시물에 정보가 없어 임시로 작성한 것입니다. 실제 설정에 맞게 바꿔 주세요.

## 폴더 구조

```
src/
  data.ts                  # 콘텐츠
  App.tsx                  # 섹션 조립, 활성 네비 추적
  sections/                # Header, Hero, Album, Members, Letter, News, Popup, Footer
  components/
    tweenui/               # Tween UI 호환 모션 컴포넌트
    Bottle.tsx             # 체리콕 병 SVG 일러스트
    FizzCanvas.tsx         # 탄산 버블 캔버스
    Layout.tsx             # 6컬럼 Frame, 그리드 라인, 섹션 헤드
    Overlays.tsx           # 로더, 커서, 릴리즈 토스트, 모달
    RollLink.tsx           # 링크용 텍스트 롤
  lib/                     # utils, 플레이스홀더 아트 생성기
```
