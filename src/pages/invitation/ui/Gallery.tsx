import { useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Lightbox } from './Lightbox';
import { Section } from '@/shared/ui';
import styles from './Gallery.module.css';

const FIRST = 9;

/** 4. 갤러리: 3열 격자 + 더보기 + 크게 보기(스와이프) */
export function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const shown = expanded ? galleryPhotos : galleryPhotos.slice(0, FIRST);

  return (
    <Section eng="Gallery" title="우리의 소중한 순간">
      <ul className={styles.grid}>
        {shown.map((p, i) => (
          <li key={p.id}>
            <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
              <PhotoImage photo={p} variant="thumb" />
            </button>
          </li>
        ))}
      </ul>
      {!expanded && galleryPhotos.length > FIRST && (
        <button type="button" className={styles.more} onClick={() => setExpanded(true)}>
          사진 더보기
        </button>
      )}
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
