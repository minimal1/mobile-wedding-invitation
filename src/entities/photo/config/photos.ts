import type { Photo } from '../model/types';

/**
 * 📷 사진 넣는 방법
 * 1) 원본을 photos-original/ 에 넣고 (대표 사진은 파일 이름을 main 으로 시작)
 * 2) `npm run photos` 실행 → src/entities/photo/config/files/ 에 최적화본 생성
 * 파일 이름 순서대로 갤러리에 나옵니다. 사진이 없으면 플레이스홀더가 보입니다.
 */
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

const real: Photo[] = Object.entries(fulls)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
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
