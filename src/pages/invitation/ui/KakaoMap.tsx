import { useEffect, useRef, useState } from 'react';
import type { Venue } from '@/entities/wedding';
import styles from './Location.module.css';

interface RoughmapLander {
  render(): void;
}
declare global {
  interface Window {
    daum?: {
      roughmap?: {
        Lander?: new (opts: { timestamp: string; key: string; mapWidth: string; mapHeight: string }) => RoughmapLander;
      };
    };
  }
}

/**
 * 카카오맵 약도: index.html 의 공식 설치 스크립트가 준비한 Lander 로 그립니다 (앱 키 필요 없음).
 * 카드 폭에 맞춰 가로:세로 4:3 으로 그리고, 스크립트가 없으면 카카오맵으로 가는 글자 링크를 보여 줍니다.
 */
export function KakaoMap({ venue }: { venue: Venue }) {
  const { timestamp, key } = venue.kakaoMap;
  const boxRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const root = document.getElementById(`daumRoughmapContainer${timestamp}`);
    const Lander = window.daum?.roughmap?.Lander;
    if (!box || !root || !Lander) {
      setFailed(true);
      return;
    }
    // 개발 모드에서 효과가 두 번 돌아도 지도는 한 번만
    if (root.dataset.started) return;
    root.dataset.started = '1';
    const width = Math.round(box.clientWidth) || 360;
    new Lander({ timestamp, key, mapWidth: String(width), mapHeight: String(Math.round((width * 3) / 4)) }).render();
  }, [timestamp, key]);

  return (
    <div ref={boxRef} className={styles.map} role="region" aria-label={`${venue.name} 지도`}>
      {failed ? (
        <a
          className={styles.mapFallback}
          href={`https://map.kakao.com/link/search/${encodeURIComponent(venue.name)}`}
          target="_blank"
          rel="noreferrer"
        >
          카카오맵에서 위치 보기
        </a>
      ) : (
        <div id={`daumRoughmapContainer${timestamp}`} className="root_daum_roughmap root_daum_roughmap_landing" />
      )}
    </div>
  );
}
