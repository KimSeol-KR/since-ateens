/**
 * SINCE A-TEENs 사이트의 모든 콘텐츠는 이 파일 하나에서 관리한다.
 * 출처: @since_ateens_official 인스타그램 게시물 (작자 승인)
 *
 * 사진 넣는 법: src/assets/ 에 파일을 넣고 import 해서 photo / cover 에 연결하면
 * 생성형 플레이스홀더 대신 실제 사진이 들어간다. (빌드 시 번들에 포함됨)
 */
import { art } from '@/lib/art';
import rohaPhoto from '@/assets/members/roha.png';
import jeongyunPhoto from '@/assets/members/jeongyun.png';
import gwiyeonPhoto from '@/assets/members/gwiyeon.png';

export const GROUP = {
  name: 'SINCE A-TEENs',
  nameKr: '신스에이틴즈',
  stylized: 'SYNSETEENS',
  instagram: 'https://www.instagram.com/since_ateens_official/',
  handle: '@since_ateens_official',
  debut: '2026-11-11T18:00:00+09:00',
  tagline: 'unwrap the fizz you hold',
  mission:
    'Like a cherry scent bursting open, a moment to fill your senses. Sweet on the tongue, sharp on the finish — this is where it starts.',
  missionKr: '톡 터지는 체리 향처럼, 너의 감각을 채울 순간.',
};

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'album', label: 'Album' },
  { id: 'members', label: 'Members' },
  { id: 'news', label: 'News' },
  { id: 'popup', label: 'Pop-up' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ALBUM = {
  title: 'Cherry Coke',
  kind: '1st Mini Album',
  code: 'SATN-CC1-1111',
  release: 'Nov. 11, 2026',
  releaseFull: '2026.11.11 (WED) 6PM KST',
  credit: 'SYNSETEENS 1st Mini Album [Cherry Coke]',
  blurb: '달콤하면서도 톡 쏘는 매력을 담은 첫 번째 미니 앨범. 지금 바로 각종 음원 사이트에서 만나보세요.',
  cover: undefined as string | undefined, // 예: '/images/cherry-coke-cover.jpg'
  tracks: [
    {
      no: '01',
      title: 'Cherry Coke',
      note: 'Title track',
      src: undefined as string | undefined, // 예: '/audio/cherry-coke.mp3' — 없으면 애니메이션만 재생
    },
    { no: '02', title: 'Cherry Coke (Inst.)', note: 'Instrumental', src: undefined as string | undefined },
  ],
};

export const STATS = [
  { value: 1, label: 'Music show win', suffix: '' },
  { value: 2, label: 'Stages complete', suffix: '' },
  { value: 3, label: 'Members', suffix: '' },
  { value: 3, label: 'Pop-up days', suffix: '' },
];

type Member = {
  no: string;
  name: string;
  roman: string;
  code: string;
  photo?: string;
  palette: 'cherry' | 'fizz' | 'lilac';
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
    palette: 'cherry',
    description: 'SINCE A-TEENs의 첫 번째 버블. 무대 위 첫 소절을 여는 체리 레드의 에너지.',
    features: ['Cherry Coke', 'Debut 2026.11.11', '#로하'],
  },
  {
    no: '(02)',
    name: '정윤',
    roman: 'JEONGYUN',
    code: 'SATN-M02',
    photo: jeongyunPhoto,
    palette: 'fizz',
    description: 'SINCE A-TEENs의 두 번째 버블. 차갑게 톡 쏘는 블루 피즈 같은 존재감.',
    features: ['Cherry Coke', 'Debut 2026.11.11', '#정윤'],
  },
  {
    no: '(03)',
    name: '귀연',
    roman: 'GWIYEON',
    code: 'SATN-M03',
    photo: gwiyeonPhoto,
    palette: 'lilac',
    description: 'SINCE A-TEENs의 세 번째 버블. 핑크빛 거품처럼 달콤하게 번지는 무드.',
    features: ['Cherry Coke', 'Debut 2026.11.11', '#귀연'],
  },
];

export const memberImage = (m: Member) =>
  m.photo ?? art({ title: m.roman, sub: m.code, palette: m.palette, big: m.name, labels: false });

export const GALLERY = [
  { src: art({ title: 'Black Stage', sub: 'Stage 02 · Complete', palette: 'noir', w: 800, h: 1000 }), alt: '블랙 무대 의상 컨셉' },
  { src: art({ title: 'Teaser', sub: 'Cherry Coke · Coming soon', palette: 'fizz', w: 800, h: 1000 }), alt: '체리콕 병 티저' },
  { src: art({ title: 'Invitation', sub: 'Dear. With SYNSETEENS', palette: 'lilac', w: 800, h: 1000 }), alt: '초대장 컨셉 포스터' },
  { src: art({ title: 'White Stage', sub: 'Music show · 1st win', palette: 'milk', w: 800, h: 1000 }), alt: '화이트 무대 의상 컨셉' },
  { src: art({ title: 'Trailer', sub: 'Since A-TEENs 🪼', palette: 'cherry', w: 800, h: 1000 }), alt: '트레일러 컨셉' },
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
  greeting: 'Dear.',
  headline: ['With SYNSETEENS,', 'unwrap the fizz you hold'],
  body: [
    'A sweet invitation from our sparkling world.',
    'We are looking for someone to join our dreamy fizz.',
    'Take a sip, find your true self',
    'with the magic of Cherry Coke.',
  ],
};

export const CLOCKS = [
  { city: 'Seoul', tz: 'Asia/Seoul' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' },
  { city: 'Los Angeles', tz: 'America/Los_Angeles' },
  { city: 'Paris', tz: 'Europe/Paris' },
];
