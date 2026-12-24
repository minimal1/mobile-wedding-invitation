import { useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Section } from '@/shared/ui';
import styles from './Gallery.module.css';
import { Lightbox } from './Lightbox';

/** 처음에 보여 줄 사진 수: 3장씩 5줄 */
const FIRST = 15;

/** 4. 갤러리: 인스타그램처럼 3장씩 격자로, 처음엔 5줄까지. 누르면 크게 보기(옆으로 넘기며) */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const total = galleryPhotos.length;
  const shown = all ? galleryPhotos : galleryPhotos.slice(0, FIRST);

  return (
    <Section label="사진첩" title="우리의 모습" className={styles.section}>
      <ul className={styles.grid}>
        {shown.map((p, i) => (
          <li key={p.id}>
            <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
              <PhotoImage photo={p} variant="thumb" />
            </button>
          </li>
        ))}
      </ul>
      {total > FIRST && !all && (
        <button type="button" className={styles.more} onClick={() => setAll(true)}>
          사진 더 보기 ({total - FIRST}장)
        </button>
      )}
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
