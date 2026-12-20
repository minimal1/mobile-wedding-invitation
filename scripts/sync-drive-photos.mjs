/**
 * 구글 드라이브 '모청사진' 폴더의 사진을 photos-original/ 로 가져온 뒤 최적화까지 합니다.
 * 배포(GitHub Actions)가 매일 이 스크립트를 돌려서, 드라이브에 사진을 올리기만 하면 다음 배포에 보입니다.
 *
 * 로그인은 키 파일 없이 워크로드 아이덴티티 제휴로 합니다. 배포 작업이 google-github-actions/auth 로
 * 그때그때 짧게 쓰는 읽기 전용 토큰을 받아 넘겨 줍니다. (설정 방법은 docs/drive-photo-sync.md)
 *   GDRIVE_ACCESS_TOKEN    : 드라이브 읽기 전용 토큰 (배포 작업이 넣어 줌)
 *   GDRIVE_PHOTO_FOLDER_ID : 드라이브 폴더 ID (GitHub 저장소 Variable)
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

const images = files.filter((f) => TYPES[f.mimeType]);
const skipped = files.filter((f) => !TYPES[f.mimeType]);
if (skipped.length) {
  console.log(`사진이 아니거나 지원하지 않는 형식이라 건너뜀 (JPG·PNG·WebP 만): ${skipped.map((f) => f.name).join(', ')}`);
}
if (images.length === 0) {
  console.log('폴더에 사진이 없어 저장소의 사진을 그대로 씁니다.');
  process.exit(0);
}

await mkdir(OUT, { recursive: true });
const names = new Set();
for (const f of images) {
  const name = safeName(f.name, f.mimeType);
  if (names.has(name)) throw new Error(`드라이브 폴더에 같은 이름의 사진이 둘 있어요: ${name}`);
  names.add(name);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media&supportsAllDrives=true`, { headers: auth });
  if (!res.ok) throw new Error(`사진을 못 받았어요: ${f.name} (${res.status})`);
  await writeFile(path.join(OUT, name), Buffer.from(await res.arrayBuffer()));
  console.log(`↓ ${name} (${Math.round(Number(f.size ?? 0) / 1024 / 1024)}MB)`);
}
console.log(`드라이브에서 ${images.length}장 받음. 웹용으로 줄입니다.\n`);

// 받은 사진을 웹용으로 줄이기 (갤러리 순서는 gallery-order.ts)
await import('./optimize-photos.mjs');
