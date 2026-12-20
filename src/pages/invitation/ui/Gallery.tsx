import { useRef, useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Icon, Section } from '@/shared/ui';
import styles from './Gallery.module.css';
import { Lightbox } from './Lightbox';

/** 4. 갤러리: 화면 폭 사진을 옆으로 넘기고(화살표·몇 번째인지), 누르면 크게 보기. 사진이 많아도 한 줄 */
export function Gallery() {
  const stripRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const total = galleryPhotos.length;

  const go = (i: number) => {
    const s = stripRef.current;
    if (!s) return;
    const next = Math.max(0, Math.min(total - 1, i));
    s.scrollTo({ left: s.clientWidth * next, behavior: 'smooth' });
  };

  return (
    <Section en="GALLERY" title="웨딩 갤러리" className={styles.section}>
      <div className={styles.viewer}>
        <ul
          ref={stripRef}
          className={styles.strip}
          tabIndex={0}
          aria-label="사진 넘겨 보기"
          onScroll={(e) => {
            const s = e.currentTarget;
            if (s.clientWidth) setCurrent(Math.round(s.scrollLeft / s.clientWidth));
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') go(current - 1);
            if (e.key === 'ArrowRight') go(current + 1);
          }}
        >
          {galleryPhotos.map((p, i) => (
            <li key={p.id}>
              <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
                <PhotoImage photo={p} variant="thumb" />
              </button>
            </li>
          ))}
        </ul>
        {total > 1 && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => go(current - 1)} disabled={current === 0} aria-label="이전 사진">
              <Icon name="left" size={26} />
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              onClick={() => go(current + 1)}
              disabled={current === total - 1}
              aria-label="다음 사진"
            >
              <Icon name="right" size={26} />
            </button>
          </>
        )}
      </div>
      <p className={styles.counter}>
        {current + 1} / {total}
      </p>
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
