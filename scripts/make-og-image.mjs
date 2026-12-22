/**
 * 카카오톡·문자 공유 미리보기 사진(public/og.png, 1200×630)을 지금 청첩장 모습대로 만듭니다.
 * 종이색 바탕 + 왼쪽에 신랑 / 신부 이름·결혼합니다·일시·장소(고운바탕), 오른쪽에 표지 사진.
 * 표지 사진은 src/entities/photo/config/files/cover.webp 를 씁니다
 * (배포 때는 드라이브 동기화가 이 파일을 드라이브 표지로 바꾼 뒤에 돌아서, 늘 지금 표지가 들어갑니다).
 * 이름·날짜·장소는 wedding-config.ts 에서 읽습니다.
 * 글꼴은 미리보기에 쓰는 글자만 담은 작은 고운바탕(scripts/og/)이라, 이름이나 장소를 바꿔 새 글자가 생기면
 * 아래 안내대로 글꼴을 다시 만들어야 합니다.
 * 사용: npm run og   (npm run build 가 먼저 부릅니다)
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { weddingConfig } from '../src/entities/wedding/config/wedding-config.ts';
import { formatWeddingDate, formatWeddingTime } from '../src/entities/wedding/lib/format.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = path.join(root, 'scripts/og');
const COVER = path.join(root, 'src/entities/photo/config/files/cover.webp');
const OUT = path.join(root, 'public/og.png');

const { groom, bride, dateTime, venue } = weddingConfig;
const text = {
  groomLabel: '신랑',
  brideLabel: '신부',
  groom: `${groom.lastName}${groom.firstName}`,
  bride: `${bride.lastName}${bride.firstName}`,
  title: '결혼합니다',
  when: `${formatWeddingDate(dateTime)} ${formatWeddingTime(dateTime)}`,
  where: venue.name,
};

// 글꼴에 없는 글자가 있으면 빈칸으로 나오므로 미리 멈춥니다
const fontChars = new Set(await readFile(path.join(fontDir, 'chars.txt'), 'utf8'));
const missing = [...new Set(Object.values(text).join(''))].filter((c) => c !== ' ' && !fontChars.has(c));
if (missing.length) {
  throw new Error(
    `공유 미리보기 글꼴에 없는 글자가 있어요: ${missing.join(' ')}\n` +
      'scripts/og/chars.txt 에 글자를 더하고 scripts/og/README.md 의 명령으로 글꼴을 다시 만들어 주세요.',
  );
}

const W = 1200;
const H = 630;
const photo = { x: 660, y: 40, w: 500, h: 550 };
const cx = 330; // 왼쪽 글자 칸의 가운데

// 표지 사진: 화면 표지처럼 위쪽 30% 지점을 기준으로 잘라 씁니다
const meta = await sharp(COVER).metadata();
const scale = Math.max((photo.w * 2) / meta.width, (photo.h * 2) / meta.height);
const rw = Math.round(meta.width * scale);
const rh = Math.round(meta.height * scale);
const cover = await sharp(COVER)
  .resize(rw, rh)
  .extract({
    left: Math.round((rw - photo.w * 2) / 2),
    top: Math.round((rh - photo.h * 2) * 0.3),
    width: photo.w * 2,
    height: photo.h * 2,
  })
  .jpeg({ quality: 86 })
  .toBuffer();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0.06 0"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#f7f6f3"/>
  <rect width="${W}" height="${H}" filter="url(#paper)"/>

  <g font-family="Gowun Batang" text-anchor="middle">
    <text x="${cx - 120}" y="196" font-size="20" fill="#6f6b65" letter-spacing="1">${esc(text.groomLabel)}</text>
    <text x="${cx + 120}" y="196" font-size="20" fill="#6f6b65" letter-spacing="1">${esc(text.brideLabel)}</text>
    <text x="${cx - 120}" y="256" font-size="46" fill="#2b2929" letter-spacing="6">${esc(text.groom)}</text>
    <text x="${cx + 120}" y="256" font-size="46" fill="#2b2929" letter-spacing="6">${esc(text.bride)}</text>
    <line x1="${cx}" y1="214" x2="${cx}" y2="262" stroke="#67635e" stroke-width="1.5" transform="rotate(35 ${cx} 238)"/>

    <text x="${cx}" y="336" font-size="30" fill="#333131" letter-spacing="4">${esc(text.title)}</text>
    <line x1="${cx - 22}" y1="386" x2="${cx + 22}" y2="386" stroke="#dcd8d1" stroke-width="1.5"/>
    <text x="${cx}" y="440" font-size="23" fill="#67635e" letter-spacing="1">${esc(text.when)}</text>
    <text x="${cx}" y="478" font-size="23" fill="#67635e" letter-spacing="1">${esc(text.where)}</text>
  </g>

  <image x="${photo.x}" y="${photo.y}" width="${photo.w}" height="${photo.h}" preserveAspectRatio="xMidYMid slice"
    href="data:image/jpeg;base64,${cover.toString('base64')}"/>
</svg>`;


const png = new Resvg(svg, {
  font: {
    fontFiles: [path.join(fontDir, 'GowunBatang-Regular.subset.ttf')],
    loadSystemFonts: false,
    defaultFontFamily: 'Gowun Batang',
  },
}).render().asPng();

await writeFile(OUT, await sharp(png).png({ palette: true, quality: 90 }).toBuffer());
console.log(`✓ 공유 미리보기 사진을 만들었어요: public/og.png (${text.groom} / ${text.bride}, ${text.when})`);
