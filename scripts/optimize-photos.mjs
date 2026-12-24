/**
 * 사진 최적화 (mobile-wedding-card-skill 의 optimize_images.js 를 React 프로젝트용으로)
 * photos-original/ 의 원본 → src/entities/photo/config/files/
 *   cover.webp : 파일 이름이 main 으로 시작하는 사진 (긴 변 1600px)
 *   full/      : 긴 변 1600px, WebP q80  (크게 보기용). 파일 이름은 원본 이름 그대로 (확장자만 .webp)
 *   thumb/     : 800×1000 (4:5) 크롭, WebP q75 (갤러리 격자용, 화면에서는 정사각형으로 잘라 보여요)
 * 갤러리 순서는 src/entities/photo/config/drive-order.ts (드라이브 order.json 에서 생성) 의 파일 이름으로 정합니다.
 * 사용: npm run photos
 */
import { mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'photos-original';
const OUT = 'src/entities/photo/config/files';
const exts = /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i;

const files = (await readdir(SRC))
  .filter((f) => exts.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (files.length === 0) {
  console.log(`${SRC}/ 에 사진이 없습니다.`);
  process.exit(0);
}

for (const dir of ['full', 'thumb']) {
  await rm(path.join(OUT, dir), { recursive: true, force: true });
  await mkdir(path.join(OUT, dir), { recursive: true });
}

const fit = (input) => input.clone().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true });
let i = 0;
const used = new Set();
for (const f of files) {
  const input = sharp(path.join(SRC, f)).rotate(); // EXIF 회전 반영
  if (/^main/i.test(f)) {
    await fit(input).webp({ quality: 82 }).toFile(path.join(OUT, 'cover.webp'));
    console.log(`✓ ${f} → cover.webp (대표 사진)`);
    continue;
  }
  i += 1;
  // 원본 파일 이름을 그대로 써서 순서 파일(drive-order.ts)과 맞춥니다
  const name = path.parse(f).name;
  if (used.has(name)) throw new Error(`같은 이름의 사진이 둘 있어요: ${name}`);
  used.add(name);
  await fit(input).webp({ quality: 80 }).toFile(path.join(OUT, 'full', `${name}.webp`));
  await input.clone().resize(800, 1000, { fit: 'cover', position: 'attention' }).webp({ quality: 75 }).toFile(path.join(OUT, 'thumb', `${name}.webp`));
  console.log(`✓ ${f} → ${name}.webp`);
}
console.log(`\n갤러리 ${i}장 완료`);
