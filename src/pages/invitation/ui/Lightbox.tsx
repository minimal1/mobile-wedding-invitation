import { useEffect, useRef, useState } from 'react';
import { PhotoImage, type Photo } from '@/entities/photo';
import styles from './Lightbox.module.css';

interface Props {
  photos: Photo[];
  /** 열려 있으면 처음 보여줄 사진 번호, 닫혀 있으면 null */
  index: number | null;
  onClose: () => void;
}

/**
 * 사진 크게 보기. <dialog> + 가로 scroll-snap 으로 손가락 스와이프를 브라우저에 맡깁니다.
 * (참고 레포의 lightbox + 터치 스와이프)
 */
export function Lightbox({ photos, index, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog || !track) return;
    if (index === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    track.scrollTo({ left: track.clientWidth * index, behavior: 'instant' });
    setCurrent(index);
  }, [index]);

  const onScroll = () => {
    const t = trackRef.current;
    if (t && t.clientWidth) setCurrent(Math.round(t.scrollLeft / t.clientWidth));
  };

  const go = (delta: number) => {
    const t = trackRef.current;
    if (!t) return;
    const next = Math.min(photos.length - 1, Math.max(0, current + delta));
    t.scrollTo({ left: t.clientWidth * next, behavior: 'smooth' });
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      aria-label="사진 크게 보기"
    >
      <div ref={trackRef} className={styles.track} onScroll={onScroll}>
        {photos.map((p) => (
          <div key={p.id} className={styles.slide}>
            <PhotoImage photo={p} variant="full" className={styles.image} />
          </div>
        ))}
      </div>
      {photos.length > 1 && (
        <p className={styles.counter}>
          {current + 1} / {photos.length}
        </p>
      )}
      <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()} aria-label="닫기">
        ×
      </button>
      {photos.length > 1 && (
        <>
          <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} disabled={current === 0} aria-label="이전 사진">
            ‹
          </button>
          <button
            type="button"
            className={`${styles.nav} ${styles.next}`}
            onClick={() => go(1)}
            disabled={current === photos.length - 1}
            aria-label="다음 사진"
          >
            ›
          </button>
        </>
      )}
    </dialog>
  );
}
