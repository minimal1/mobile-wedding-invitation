/**
 * 구글 드라이브 '모청사진' 폴더의 사진을 photos-original/ 로 가져온 뒤 최적화까지 합니다.
 * 배포(GitHub Actions)가 매일 이 스크립트를 돌려서, 드라이브에 사진을 올리기만 하면 다음 배포에 보입니다.
 *
 * 로그인은 키 파일 없이 워크로드 아이덴티티 제휴로 합니다. 배포 작업이 google-github-actions/auth 로
 * 그때그때 짧게 쓰는 읽기 전용 토큰을 받아 넘겨 줍니다. (설정 방법은 docs/drive-photo-sync.md)
 *   GDRIVE_ACCESS_TOKEN    : 드라이브 읽기 전용 토큰 (배포 작업이 넣어 줌)
 *   GDRIVE_PHOTO_FOLDER_ID : 드라이브 폴더 ID (GitHub 저장소 Variable)
 * 폴더 안의 order.json 으로 표지와 갤러리 순서를 정해요: {"top": "SM_02135", "gallery": ["SM_03094", "SM_02214-3"]}
 * 둘 중 하나라도 없으면 아무것도 하지 않고 넘어갑니다 (저장소에 커밋된 사진으로 배포).
 *
 * 추가 패키지 없이 Node 내장 fetch 만 씁니다. 토큰은 출력하지 않습니다.
 * 사용: npm run photos:sync
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const TOKEN = process.env.GDRIVE_ACCESS_TOKEN;
const FOLDER = process.env.GDRIVE_PHOTO_FOLDER_ID;
const OUT = 'photos-original';
const TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

if (!TOKEN || !FOLDER) {
  console.log('드라이브 설정(GCP_WORKLOAD_IDENTITY_PROVIDER, GCP_SERVICE_ACCOUNT, GDRIVE_PHOTO_FOLDER_ID)이 없어 저장소의 사진을 그대로 씁니다.');
  process.exit(0);
}

/** 파일 이름을 안전하게 (경로 문자 제거, 확장자 보장) */
function safeName(name, mimeType) {
  let n = path.basename(name).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').replace(/^\.+/, '');
  if (!path.extname(n)) n += TYPES[mimeType];
  return n;
}

const auth = { Authorization: `Bearer ${TOKEN}` };

const files = [];
let pageToken = '';
do {
  const params = new URLSearchParams({
    q: `'${FOLDER.replace(/'/g, '')}' in parents and trashed = false`,
    fields: 'nextPageToken, files(id, name, mimeType, size)',
    pageSize: '200',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });
  if (pageToken) params.set('pageToken', pageToken);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`, { headers: auth });
  if (!res.ok) throw new Error(`폴더 목록을 못 읽었어요 (${res.status}). 폴더를 서비스 계정 이메일에 공유했는지, 폴더 ID 가 맞는지 확인해 주세요.`);
  const body = await res.json();
  files.push(...body.files);
  pageToken = body.nextPageToken ?? '';
} while (pageToken);

const ORDER_FILE = 'order.json';
const ORDER_TS = 'src/entities/photo/config/drive-order.ts';
const base = (n) => path.parse(n).name;

/** 드라이브의 order.json 읽기. 없거나 형식이 틀리면 null (표지는 그대로, 갤러리는 파일 이름 순) */
async function readOrder() {
  const f = files.find((x) => x.name.trim().toLowerCase() === ORDER_FILE);
  if (!f) {
    console.log(`${ORDER_FILE} 이 없어 표지는 그대로, 갤러리는 파일 이름 순서로 보여요.`);
    return null;
  }
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media&supportsAllDrives=true`, { headers: auth });
  if (!res.ok) {
    console.log(`${ORDER_FILE} 을 못 읽었어요 (${res.status}). 표지는 그대로, 갤러리는 파일 이름 순서로 보여요.`);
    return null;
  }
  try {
    const o = JSON.parse((await res.text()).replace(/^\uFEFF/, ''));
    const okTop = o.top === undefined || typeof o.top === 'string';
    const okGallery = o.gallery === undefined || (Array.isArray(o.gallery) && o.gallery.every((g) => typeof g === 'string'));
    if (!o || typeof o !== 'object' || !okTop || !okGallery) throw new Error('shape');
    return { top: o.top?.trim() || '', gallery: (o.gallery ?? []).map((g) => g.trim()).filter(Boolean) };
  } catch {
    console.log(`${ORDER_FILE} 형식이 맞지 않아요. 예: {"top": "SM_02135", "gallery": ["SM_03094", "SM_02214-3"]}. 표지는 그대로, 갤러리는 파일 이름 순서로 보여요.`);
    return null;
  }
}

const images = files.filter((f) => TYPES[f.mimeType]);
const skipped = files.filter((f) => !TYPES[f.mimeType] && f.name.trim().toLowerCase() !== ORDER_FILE);
if (skipped.length) {
  console.log(`사진이 아니거나 지원하지 않는 형식이라 건너뜀 (JPG·PNG·WebP 만): ${skipped.map((f) => f.name).join(', ')}`);
}
if (images.length === 0) {
  console.log('폴더에 사진이 없어 저장소의 사진을 그대로 씁니다.');
  process.exit(0);
}

for (const f of images) f.safe = safeName(f.name, f.mimeType);
const seen = new Set();
for (const f of images) {
  if (seen.has(f.safe)) throw new Error(`드라이브 폴더에 같은 이름의 사진이 둘 있어요: ${f.safe}`);
  seen.add(f.safe);
}

/** order.json 의 이름 → 사진. 확장자 없이 적어도 되고, 앞부분만 적어도 돼요 (같은 이름 우선) */
function match(key) {
  const k = base(key);
  const exact = images.find((f) => base(f.safe) === k);
  if (exact) return exact;
  const hits = images.filter((f) => base(f.safe).startsWith(k)).sort((a, b) => a.safe.localeCompare(b.safe));
  if (hits.length > 1) console.log(`"${key}" 로 시작하는 사진이 여러 장이라 ${hits[0].safe} 를 씁니다: ${hits.map((h) => h.safe).join(', ')}`);
  if (hits.length === 0) console.log(`"${key}" 에 맞는 사진이 폴더에 없어요. 건너뜁니다.`);
  return hits[0];
}

const order = await readOrder();
const cover = order?.top ? match(order.top) : undefined;
const gallery = [...new Set((order?.gallery ?? []).map(match).filter(Boolean))];
// 표지로 쓴 사진은 gallery 에 적었을 때만 갤러리에도 나와요
const inGallery = images.filter((f) => f !== cover || gallery.includes(f));

await mkdir(OUT, { recursive: true });
for (const f of images) {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media&supportsAllDrives=true`, { headers: auth });
  if (!res.ok) throw new Error(`사진을 못 받았어요: ${f.name} (${res.status})`);
  const buf = Buffer.from(await res.arrayBuffer());
  // optimize-photos 는 main 으로 시작하는 파일을 표지(cover.webp)로 만들어요
  if (f === cover) await writeFile(path.join(OUT, `main__cover${path.extname(f.safe)}`), buf);
  if (inGallery.includes(f)) await writeFile(path.join(OUT, f.safe), buf);
  console.log(`↓ ${f.safe} (${Math.round(Number(f.size ?? 0) / 1024 / 1024)}MB)${f === cover ? ' → 표지' : ''}`);
}

// 갤러리 순서를 앱이 읽는 파일로 (배포 때만 바뀌고 저장소에는 커밋하지 않아요)
const ordered = gallery.filter((f) => inGallery.includes(f)).map((f) => base(f.safe));
await writeFile(
  ORDER_TS,
  `// 배포 때 드라이브 '모청사진' 폴더의 order.json 으로 자동으로 채워지는 파일이에요. 직접 고치지 마세요.\n` +
    `// 여기 없는 사진은 맨 뒤에 파일 이름 순서로 붙어요.\nexport const galleryOrder: string[] = ${JSON.stringify(ordered, null, 2)};\n` +
    `// 표지로 쓴 사진의 이름. 표지를 누르면 갤러리의 이 사진부터 크게 보여요.\nexport const coverName: string = ${JSON.stringify(cover ? base(cover.safe) : '')};\n`,
);
console.log(`드라이브에서 ${images.length}장 받음${cover ? `, 표지: ${cover.safe}` : ''}, 갤러리 순서: ${ordered.join(' → ') || '파일 이름 순'}. 웹용으로 줄입니다.\n`);

await import('./optimize-photos.mjs');
