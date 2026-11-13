/**
 * 실제 사진이 들어가기 전까지 쓰는 생성형 플레이스홀더 아트 (SVG data URI).
 * public/images/ 에 사진을 넣고 data.ts 의 photo 경로만 채우면 자동으로 교체된다.
 */

type Palette = { a: string; b: string; c: string; ink: string };

export const PALETTES: Record<string, Palette> = {
  cherry: { a: '#ff2d6f', b: '#ffb8db', c: '#7fd6ff', ink: '#1c0a10' },
  fizz: { a: '#2b6cff', b: '#ff9ccc', c: '#cfefff', ink: '#06122b' },
  lilac: { a: '#c77dff', b: '#ffd1ec', c: '#ff2d6f', ink: '#1d0b26' },
  noir: { a: '#2a2a2e', b: '#c9c9cf', c: '#ff2d6f', ink: '#050505' },
  milk: { a: '#f5f2ef', b: '#d9d4d0', c: '#ff7aa8', ink: '#9b9592' },
};

function rand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function hash(str: string) {
  let h = 7;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h) + 1;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** 트랙 아바타 등에 쓰는 체리 아이콘 */
export const cherryIcon = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx="40%" cy="30%"><stop offset="0" stop-color="#ffd1e6"/><stop offset="1" stop-color="#ff2d6f"/></radialGradient></defs><rect width="64" height="64" fill="#1c0a10"/><path d="M24 40C26 26 34 16 44 11M38 43c0-12 2-24 6-32" stroke="#ffb8db" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="22" cy="45" r="10" fill="url(#g)"/><circle cx="40" cy="47" r="9" fill="url(#g)"/></svg>',
)}`;

export function art({
  title,
  sub = '',
  palette = 'cherry',
  w = 800,
  h = 1000,
  big,
  labels = true,
}: {
  title: string;
  sub?: string;
  palette?: keyof typeof PALETTES;
  w?: number;
  h?: number;
  /** 화면 중앙에 크게 들어갈 글자 (예: 멤버 이름) */
  big?: string;
  /** false면 하단 제목/부제 텍스트를 그리지 않음 */
  labels?: boolean;
}) {
  const p = PALETTES[palette];
  const r = rand(hash(title + sub + palette));
  const bubbles = Array.from({ length: 26 }, () => {
    const cx = r() * w;
    const cy = r() * h;
    const rad = 4 + r() ** 3 * 70;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="url(#bub)" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  }).join('');
  const sparkles = Array.from({ length: 14 }, () => {
    const x = r() * w;
    const y = r() * h;
    const s = 4 + r() * 10;
    return `<path d="M${x} ${y - s}L${x + s * 0.22} ${y - s * 0.22}L${x + s} ${y}L${x + s * 0.22} ${y + s * 0.22}L${x} ${y + s}L${x - s * 0.22} ${y + s * 0.22}L${x - s} ${y}L${x - s * 0.22} ${y - s * 0.22}Z" fill="#fff" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
  }).join('');

  const textColor = palette === 'milk' ? '#1a1a1a' : '#ffffff';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs>
<radialGradient id="bg" cx="50%" cy="18%" r="95%"><stop offset="0" stop-color="${p.b}"/><stop offset="0.45" stop-color="${p.a}"/><stop offset="1" stop-color="${p.ink}"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="0%" r="60%"><stop offset="0" stop-color="${p.c}" stop-opacity="0.9"/><stop offset="1" stop-color="${p.c}" stop-opacity="0"/></radialGradient>
<radialGradient id="bub" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity="0.95"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.15"/><stop offset="0.85" stop-color="#fff" stop-opacity="0.05"/><stop offset="1" stop-color="#fff" stop-opacity="0.6"/></radialGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0"/></filter>
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<rect width="100%" height="100%" fill="url(#glow)"/>
${bubbles}${sparkles}
${big ? `<text x="50%" y="56%" text-anchor="middle" font-family="IBM Plex Sans KR, sans-serif" font-weight="600" font-size="${Math.round(w * 0.3)}" fill="${textColor}" opacity="0.92">${esc(big)}</text>` : ''}
${labels ? `<text x="36" y="${h - 64}" font-family="Archivo, sans-serif" font-weight="800" font-size="${Math.round(w * 0.055)}" fill="${textColor}" letter-spacing="1">${esc(title.toUpperCase())}</text>
<text x="36" y="${h - 32}" font-family="Inter Tight, sans-serif" font-size="${Math.round(w * 0.026)}" fill="${textColor}" opacity="0.8">${esc(sub)}</text>` : ''}
<rect width="100%" height="100%" filter="url(#grain)"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
