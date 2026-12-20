import { useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Section } from '@/shared/ui';
import styles from './Gallery.module.css';
import { Lightbox } from './Lightbox';

/** 4. 갤러리: 세 줄 격자, 누르면 크게 보기(옆으로 넘기기) */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section title="우리의 시간" sub="사진을 누르면 크게 볼 수 있어요">
      <ul className={styles.grid}>
        {galleryPhotos.map((p, i) => (
          <li key={p.id}>
            <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
              <PhotoImage photo={p} variant="thumb" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
