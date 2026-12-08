import { useEffect, useRef, useState } from 'react';
import styles from './BgmToggle.module.css';

/**
 * 배경음악 토글 (참고 레포의 bgm.js).
 * 모바일 자동재생 정책 때문에 첫 터치 때 재생을 시도하고, 이후엔 버튼으로 켜고 끕니다.
 */
export function BgmToggle({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const first = () => {
      audio.play().then(
        () => setPlaying(true),
        () => {},
      );
    };
    window.addEventListener('pointerdown', first, { once: true });
    return () => window.removeEventListener('pointerdown', first);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(
        () => setPlaying(true),
        () => {},
      );
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        type="button"
        className={styles.btn}
        aria-pressed={playing}
        aria-label={playing ? '배경음악 끄기' : '배경음악 켜기'}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={toggle}
      >
        {playing ? '♪' : '♪̸'}
      </button>
    </>
  );
}
