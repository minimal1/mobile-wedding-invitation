import { useRef, useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Icon, Section } from '@/shared/ui';
import styles from './Gallery.module.css';
import { Lightbox } from './Lightbox';

/** 4. 갤러리: 옆으로 넘기는 사진 띠 + 이전/다음 버튼 + 누르면 크게 보기 */
export function Gallery() {
  const stripRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const step = (dir: number) => {
    const s = stripRef.current;
    if (s) s.scrollBy({ left: dir * s.clientWidth * 0.82, behavior: 'smooth' });
  };

  return (
    <Section title="우리의 시간" tone="band" className={styles.section}>
      <ul
        ref={stripRef}
        className={styles.strip}
        tabIndex={0}
        aria-label="사진 넘겨 보기"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        {galleryPhotos.map((p, i) => (
          <li key={p.id}>
            <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
              <PhotoImage photo={p} variant="thumb" />
              <span className={styles.zoom} aria-hidden="true">
                <Icon name="zoom" size={20} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>옆으로 넘기고, 누르면 크게 볼 수 있어요</p>
      <div className={styles.nav}>
        <button type="button" onClick={() => step(-1)} aria-label="이전 사진">
          <Icon name="left" size={22} />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="다음 사진">
          <Icon name="right" size={22} />
        </button>
      </div>
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
