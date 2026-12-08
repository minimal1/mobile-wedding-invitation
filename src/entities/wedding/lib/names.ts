import type { Parent, Person, Venue } from '../model/types';

export const fullName = (p: Person) => `${p.lastName}${p.firstName}`;

export const parentName = (p: Parent) => (p.deceased ? `故 ${p.name}` : p.name);

/** 예식장 이름으로 지도 앱 검색 링크를 만듭니다 (좌표 없이도 동작) */
export function mapLinks(venue: Venue) {
  const q = encodeURIComponent(venue.name);
  return [
    { key: 'naver', label: '네이버 지도', href: `https://map.naver.com/p/search/${q}` },
    { key: 'kakao', label: '카카오맵', href: `https://map.kakao.com/link/search/${q}` },
    { key: 'tmap', label: '티맵', href: `https://apis.openapi.sk.com/tmap/app/routes?goalname=${q}` },
  ];
}

/** API 키 없이 쓸 수 있는 구글 지도 임베드 주소 */
export const mapEmbedUrl = (venue: Venue) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(`${venue.address} ${venue.name}`)}&z=16&output=embed`;
