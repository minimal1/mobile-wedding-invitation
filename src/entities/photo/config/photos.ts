import type { Photo } from '../model/types';

/**
 * 📷 사진 넣는 방법
 * 1) 원본을 photos-original/ 에 넣고 (대표 사진은 파일 이름을 main 으로 시작)
 * 2) `npm run photos` 실행 → src/entities/photo/config/files/ 에 최적화본 생성 (원본 파일 이름 유지)
 * 배포 때는 구글 드라이브 '모청사진' 폴더에서 사진을 가져오고, 폴더의 order.json 으로
 * 표지와 갤러리 순서를 정합니다 (docs/drive-photo-sync.md). 그 순서가 ./drive-order.ts 에 들어와요.
 * 순서에 없는 사진은 맨 뒤에 파일 이름 순으로 붙습니다. 사진이 없으면 플레이스홀더가 보입니다.
 */
import { coverName, galleryOrder } from './drive-order';
const fulls = import.meta.glob<string>('/src/entities/photo/config/files/full/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
});
const thumbs = import.meta.glob<string>('/src/entities/photo/config/files/thumb/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
});
const covers = import.meta.glob<string>('/src/entities/photo/config/files/cover.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
});

const baseName = (path: string) => path.split('/').pop()!.replace(/\.\w+$/, '');
const thumbByName = new Map(Object.entries(thumbs).map(([p, url]) => [baseName(p), url]));

const rank = (id: string) => {
  const i = galleryOrder.findIndex((n) => baseName(n) === id);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

const real: Photo[] = Object.entries(fulls)
  .sort(([a], [b]) => rank(baseName(a)) - rank(baseName(b)) || a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, full], i) => {
    const id = baseName(path);
    return { id, full, thumb: thumbByName.get(id) ?? full, label: `사진 ${i + 1}` };
  });

const placeholders: Photo[] = Array.from({ length: 12 }, (_, i) => ({
  id: `placeholder-${i + 1}`,
  label: `사진 ${i + 1}`,
}));

export const galleryPhotos: Photo[] = real.length > 0 ? real : placeholders;
export const coverPhoto: Photo = { id: 'cover', full: Object.values(covers)[0], label: '대표 사진' };

/**
 * 표지를 눌렀을 때 크게 보기에 넘길 사진들과 처음 보여줄 번호.
 * 표지 사진이 갤러리에도 있으면 갤러리의 그 사진부터, 없으면 표지를 맨 앞에 두고 갤러리로 이어집니다.
 */
const coverIndex = real.findIndex((p) => p.id === coverName);
export const coverViewer: { photos: Photo[]; start: number } =
  coverIndex >= 0 ? { photos: real, start: coverIndex } : { photos: [coverPhoto, ...real], start: 0 };
