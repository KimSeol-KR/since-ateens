/**
 * SINCE A-TEENs 사이트의 모든 콘텐츠는 이 파일 하나에서 관리한다.
 * 출처: @since_ateens_official 인스타그램 게시물 (작자 승인)
 *
 * 사진 넣는 법: src/assets/ 에 파일을 넣고 import 해서 photo / cover 에 연결하면
 * 생성형 플레이스홀더 대신 실제 사진이 들어간다. (빌드 시 번들에 포함됨)
 */
import { art } from '@/lib/art';
import rohaPhoto from '@/assets/members/roha.webp';
import jeongyunPhoto from '@/assets/members/jeongyun.webp';
import gwiyeonPhoto from '@/assets/members/gwiyeon.webp';
import seulbiPhoto from '@/assets/members/seulbi.webp';
import glitterConcept from '@/assets/albums/glitter-concept.jpg';
import glitterTracklist from '@/assets/albums/glitter-tracklist.webp';
import whiteCastlePhoto from '@/assets/white-castle.webp';

export const GROUP = {
  name: 'SINCE A-TEENs',
  nameKr: '신스에이틴즈',
  stylized: 'SINCEATEENS',
  instagram: 'https://www.instagram.com/since_ateens_official/',
  handle: '@since_ateens_official',
  debut: '2026-11-11T18:00:00+09:00',
  tagline: 'shine brighter than yesterday',
  mission:
    'Shine brighter than yesterday. A prism of light unfolding in every glance — select the moment that makes you glitter.',
  missionKr: '어제보다 더 눈부시게 빛나는 순간, 지금 너만의 빛을 선택해.',
};

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'album', label: 'Album' },
  { id: 'members', label: 'Members' },
  { id: 'news', label: 'News' },
  { id: 'popup', label: 'Pop-up' },
  { id: 'contact', label: 'Contact' },
] as const;

export type AlbumTrack = {
  no: string;
  title: string;
  note: string;
  isTitle?: boolean;
  src?: string;
};

export type AlbumInfo = {
  id: string;
  title: string;
  kind: string;
  code: string;
  release: string;
  releaseFull: string;
  credit: string;
  blurb: string;
  cover?: string;
  conceptPost?: string;
  tracklistPost?: string;
  tracks: AlbumTrack[];
};

export const ALBUMS: AlbumInfo[] = [
  {
    id: 'glitter',
    title: 'GLITTER',
    kind: '2nd Mini Album',
    code: 'SATN-GL2-1129',
    release: 'Nov. 29, 2026',
    releaseFull: '2026.11.29 (SUN) 6PM KST',
    credit: 'SINCEATEENS 2nd Mini Album [GLITTER]',
    blurb:
      '어제보다 더 눈부시게 빛나는 순간 — Shine brighter than yesterday. 신규 멤버 슬비와 함께 4인 체제로 선보이는 두 번째 미니 앨범 [GLITTER].',
    cover: glitterConcept,
    conceptPost: 'https://www.instagram.com/p/DfupLp1sega/',
    tracklistPost: 'https://www.instagram.com/p/DgHFf4szeUE/',
    tracks: [
      { no: '01', title: 'GOLDEN GLOW', note: 'Track 01', src: undefined },
      { no: '02', title: 'SELECT', note: 'Title track', isTitle: true, src: undefined },
      { no: '03', title: 'RUSH', note: 'Track 03', src: undefined },
      { no: '04', title: 'CLOUD NINE', note: 'Track 04', src: undefined },
      { no: '05', title: 'OFF THE RADAR', note: 'Track 05', src: undefined },
    ],
  },
  {
    id: 'cherry-coke',
    title: 'Cherry Coke',
    kind: '1st Mini Album',
    code: 'SATN-CC1-1111',
    release: 'Nov. 11, 2026',
    releaseFull: '2026.11.11 (WED) 6PM KST',
    credit: 'SYNSETEENS 1st Mini Album [Cherry Coke]',
    blurb: '달콤하면서도 톡 쏘는 매력을 담은 첫 번째 미니 앨범. 지금 바로 각종 음원 사이트에서 만나보세요.',
    cover: undefined,
    tracks: [
      {
        no: '01',
        title: 'Cherry Coke',
        note: 'Title track',
        isTitle: true,
        src: undefined, // 예: '/audio/cherry-coke.mp3' — 없으면 애니메이션만 재생
      },
      { no: '02', title: 'Cherry Coke (Inst.)', note: 'Instrumental', src: undefined },
    ],
  },
];

/** Hero · ReleaseToast 등 최신 릴리즈 표시용 */
export const ALBUM = ALBUMS[0];

export const STATS = [
  { value: 1, label: 'Music show win', suffix: '' },
  { value: 2, label: 'Mini albums', suffix: '' },
  { value: 4, label: 'Members', suffix: '' },
  { value: 3, label: 'Pop-up days', suffix: '' },
];

type Member = {
  no: string;
  name: string;
  roman: string;
  code: string;
  photo?: string;
  instagram?: string;
  isNew?: boolean;
  palette: 'cherry' | 'fizz' | 'lilac' | 'milk';
  description: string;
  features: string[];
};

export const MEMBERS: Member[] = [
  {
    no: '(01)',
    name: '로하',
    roman: 'ROHA',
    code: 'SATN-M01',
    photo: rohaPhoto,
    instagram: 'https://www.instagram.com/p/DfuL4IQMce-/',
    palette: 'cherry',
    description: 'SINCE A-TEENs의 첫 번째 빛. 깊고 선명한 눈빛으로 무대의 시작을 여는 시그니처 에너지.',
    features: ['2nd Mini [GLITTER]', 'Debut 2026.11.11', '#로하'],
  },
  {
    no: '(02)',
    name: '정윤',
    roman: 'JEONGYUN',
    code: 'SATN-M02',
    photo: jeongyunPhoto,
    instagram: 'https://www.instagram.com/p/DfuMCepMlRE/',
    palette: 'fizz',
    description: 'SINCE A-TEENs의 두 번째 빛. 차갑게 반짝이는 크리스탈처럼 맑고 톡 쏘는 존재감.',
    features: ['2nd Mini [GLITTER]', 'Debut 2026.11.11', '#정윤'],
  },
  {
    no: '(03)',
    name: '귀연',
    roman: 'GWIYEON',
    code: 'SATN-M03',
    photo: gwiyeonPhoto,
    instagram: 'https://www.instagram.com/p/DfuMKNgMBOq/',
    palette: 'lilac',
    description: 'SINCE A-TEENs의 세 번째 빛. 몽환적인 글리터처럼 부드럽게 스며드는 우아한 무드.',
    features: ['2nd Mini [GLITTER]', 'Debut 2026.11.11', '#귀연'],
  },
  {
    no: '(04)',
    name: '슬비',
    roman: 'SEULBI',
    code: 'SATN-M04',
    photo: seulbiPhoto,
    instagram: 'https://www.instagram.com/p/DfuMUx-McP0/',
    isNew: true,
    palette: 'milk',
    description: '신스에이틴즈에 새롭게 합류한 빛나는 보석. 밝은 에너지와 아름다운 목소리로 팀에 새로운 반짝임을 더한다.',
    features: ['New Member', '2nd Mini [GLITTER]', '#슬비'],
  },
];

export const memberImage = (m: Member) =>
  m.photo ?? art({ title: m.roman, sub: m.code, palette: m.palette, big: m.name, labels: false });

export const GALLERY = [
  { src: glitterConcept, alt: '2nd Mini Album [GLITTER] 단체 컨셉 포토' },
  { src: rohaPhoto, alt: '[GLITTER] 컨셉 포토 — 로하 (ROHA)' },
  { src: jeongyunPhoto, alt: '[GLITTER] 컨셉 포토 — 정윤 (JEONGYUN)' },
  { src: gwiyeonPhoto, alt: '[GLITTER] 컨셉 포토 — 귀연 (GWIYEON)' },
  { src: seulbiPhoto, alt: '[GLITTER] 컨셉 포토 — 슬비 (SEULBI)' },
  { src: glitterTracklist, alt: '2nd Mini Album [GLITTER] 트랙리스트' },
];

export type NewsTag = 'release' | 'stage' | 'event';

export const NEWS: {
  date: string;
  tag: NewsTag;
  title: string;
  excerpt: string;
  body: string;
}[] = [
  {
    date: 'Dec. 2026',
    tag: 'event',
    title: 'SINCEATEENS × WHITE CASTLE Room Cafe',
    excerpt: '반짝이는 매력의 신스에이틴즈가 감성적인 휴식 공간 화이트캐슬 룸카페의 새로운 홍보모델로 함께합니다! 🏰💕',
    body: '🤍 SINCEATEENS × WHITE CASTLE 🤍\n\n✨ 신스에이틴즈, 화이트캐슬의 새로운 홍보모델로 함께합니다!\n\n반짝이는 매력으로 사랑받는 신스에이틴즈가 감성적인 휴식 공간 화이트캐슬 룸카페의 홍보모델로 발탁되었습니다! 🏰💕\n\n친구들과 편안하게 쉬고, 즐거운 추억을 만들 수 있는 특별한 공간 화이트캐슬!\n여러분의 특별한 하루, 화이트캐슬에서 함께해요!\n\nSINCEATEENS with WHITE CASTLE\nA little break, a lovely memory. ✨\n\n#신스에이틴즈 #SINCEATEENS #화이트캐슬 #화이트캐슬룸카페 #인천룸카페',
  },
  {
    date: 'Nov. 29, 2026',
    tag: 'release',
    title: '2nd Mini Album [GLITTER] — Tracklist & Concept Photo',
    excerpt: '타이틀곡 SELECT 포함 총 5트랙! 신규 멤버 슬비와 함께하는 4인 체제 컨셉 포토와 트랙리스트를 공개합니다. ✨',
    body: 'SINCEATEENS 2nd Mini Album [GLITTER]\n✨ 2026.11.29 6PM (KST)\n\nSHINE BRIGHTER THAN YESTERDAY\n신규 멤버 슬비의 합류와 함께 4인 체제로 돌아온 신스에이틴즈의 두 번째 미니 앨범 [GLITTER]!\n\n🎵 TRACKLIST\n01. GOLDEN GLOW\n02. SELECT *TITLE\n03. RUSH\n04. CLOUD NINE\n05. OFF THE RADAR\n\n#SINCEATEENS #신스에이틴즈 #GLITTER #SELECT',
  },
  {
    date: 'Nov. 13, 2026',
    tag: 'event',
    title: 'Cherry Coke Sweet Studio pop-up opens',
    excerpt: '눈부신 핑크빛 거품과 달콤한 체리 향이 가득한 곳. 발매 기념 팝업에 여러분을 초대합니다.',
    body: '눈부신 핑크빛 거품과 달콤한 체리 향이 가득한 곳,\nSYNSETEENS의 첫 번째 미니앨범 [Cherry Coke] 발매 기념 팝업 이벤트에 여러분을 초대합니다! 💖\n환상적인 공간 속에서 체리콕의 반짝이는 에너지를 직접 경험해 보세요.\n\n📍 EVENT INFO\n기간: 2026. 11. 13 (금) ~ 11. 15 (일)\n장소: 체리콕 스윗 스튜디오 (상세 주소 추후 공지)\n운영 시간: AM 11:00 ~ PM 8:00',
  },
  {
    date: 'Nov. 12, 2026',
    tag: 'stage',
    title: 'Stage 02. Complete!',
    excerpt: '두 번째 음악방송까지 달려온 우리! 오늘도 저희만의 색깔로 무대를 가득 채우고 돌아왔습니다.',
    body: 'STAGE 02. COMPLETE! ✨\n\n두 번째 음악방송까지 달려온 우리!\n매번 새로운 에너지와 설렘으로 채워지는 무대라 그런지 시간이 정말 빠르게 지나가는 것 같아요.\n\n오늘도 저희만의 색깔로 무대를 가득 채우고 돌아왔습니다.\n함께해 주신 모든 분들 덕분에 더 즐거운 하루였어요!',
  },
  {
    date: 'Nov. 12, 2026',
    tag: 'stage',
    title: 'First music show win',
    excerpt: '음악방송 1위라는 소중한 순간을 함께하게 되었습니다. Thank you for your endless love and support!',
    body: '음악방송 1위라는 소중한 순간을 함께하게 되었습니다.\n보내주신 사랑과 응원에 진심으로 감사드립니다.\n앞으로도 더 좋은 모습으로 보답하겠습니다. 🤍\n\nThank you for your endless love and support!',
  },
  {
    date: 'Nov. 11, 2026',
    tag: 'release',
    title: '1st Mini Album [Cherry Coke] out now',
    excerpt: '신스에이틴즈의 첫 번째 미니 앨범 [Cherry Coke]가 발매되었습니다. 🍒🥤',
    body: '📢 Since Ateens 1ST MINI ALBUM [Cherry Coke] RELEASE\n\n신스에이틴즈(Since Ateens)의 첫 번째 미니 앨범 [Cherry Coke]가 발매되었습니다! 🍒🥤\n\n달콤하면서도 톡 쏘는 매력을 담은 이번 앨범, 지금 바로 각종 음원 사이트에서 만나보세요.\n\n🎵 TITLE TRACK : Cherry Coke\n\n멤버들의 새로운 시작을 함께 응원해 주세요! 여러분의 많은 관심과 사랑 부탁드립니다. 💗\n\n#SINCEATEENS #신스에이틴즈 #CherryCoke',
  },
  {
    date: 'Nov. 11, 2026',
    tag: 'release',
    title: 'Cherry Coke — coming soon',
    excerpt: '톡 터지는 체리 향처럼, 너의 감각을 채울 순간. 🍒✨',
    body: '톡 터지는 체리 향처럼, 너의 감각을 채울 순간. 🍒✨\nSYNSETEENS 1st Mini Album [Cherry Coke]\n2026.11.11 6pm Coming Soon. 🪽',
  },
  {
    date: 'Mar. 01, 2025',
    tag: 'release',
    title: 'Since A-TEENs trailer',
    excerpt: '모든 이야기의 시작. Since A-TEENs 🪼 trailer.',
    body: 'Since A-TEENs 🪼 trailer\n#신스에이틴즈',
  },
];

export const POPUP = {
  name: 'Cherry Coke Sweet Studio',
  nameKr: '체리콕 스윗 스튜디오',
  start: '2026-11-13',
  end: '2026-11-15',
  openHour: 11,
  closeHour: 20,
  dateLabel: '2026. 11. 13 (FRI) — 11. 15 (SUN)',
  hoursLabel: 'AM 11:00 — PM 8:00',
  location: '체리콕 스윗 스튜디오 (상세 주소 추후 공지)',
  faq: [
    {
      question: '언제 열리나요?',
      answer: '2026년 11월 13일(금)부터 11월 15일(일)까지 3일간 운영합니다.',
    },
    {
      question: '어디에서 열리나요?',
      answer: '체리콕 스윗 스튜디오에서 열립니다. 상세 주소는 공식 인스타그램을 통해 추후 공지됩니다.',
    },
    {
      question: '운영 시간은 어떻게 되나요?',
      answer: '매일 오전 11시부터 오후 8시까지 운영합니다.',
    },
    {
      question: '무엇을 경험할 수 있나요?',
      answer:
        '눈부신 핑크빛 거품과 달콤한 체리 향이 가득한 공간에서 [Cherry Coke]의 반짝이는 에너지를 직접 경험할 수 있습니다.',
    },
  ],
};

export const LETTER = {
  eyebrow: 'SINCEATEENS × WHITE CASTLE',
  greeting: 'Now, at White Castle ♡',
  headline: ['A little break,', 'a lovely memory.'],
  image: whiteCastlePhoto,
  imageAlt: 'SINCEATEENS × WHITE CASTLE 룸카페 홍보모델 포스터',
  body: [
    '신스에이틴즈가 감성적인 휴식 공간 화이트캐슬 룸카페의 새로운 홍보모델로 함께합니다! 🏰💕',
    '친구들과 편안하게 쉬고, 즐거운 추억을 만들 수 있는 특별한 공간 화이트캐슬.',
    '앞으로 신스에이틴즈와 화이트캐슬이 함께 만들어 갈 새로운 모습에도 많은 관심과 사랑 부탁드립니다.',
    '여러분의 특별한 하루, 지금 바로 화이트캐슬에서 함께해요. ✨',
  ],
  tags: ['#신스에이틴즈', '#화이트캐슬', '#화이트캐슬룸카페', '#인천룸카페'],
  ctaLabel: 'Visit White Castle post',
  ctaHref: 'https://www.instagram.com/p/Dgb4rj8TJZs/',
  signature: '— SINCEATEENS with WHITE CASTLE',
};

export const CLOCKS = [
  { city: 'Seoul', tz: 'Asia/Seoul' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' },
  { city: 'Los Angeles', tz: 'America/Los_Angeles' },
  { city: 'Paris', tz: 'Europe/Paris' },
];
