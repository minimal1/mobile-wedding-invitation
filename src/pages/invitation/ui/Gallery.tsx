import { useState } from 'react';
import { galleryPhotos, PhotoImage } from '@/entities/photo';
import { Icon } from '@/shared/ui';
import styles from './Gallery.module.css';
import { Lightbox } from './Lightbox';

/** 시트 '사진': 두 줄 격자, 누르면 크게 보기(옆으로 넘기기) */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      <p className={styles.hint}>누르면 크게 보고, 옆으로 넘길 수 있어요</p>
      <ul className={styles.grid}>
        {galleryPhotos.map((p, i) => (
          <li key={p.id}>
            <button type="button" className={styles.item} onClick={() => setOpen(i)} aria-label={`${p.label} 크게 보기`}>
              <PhotoImage photo={p} variant="thumb" />
              <span className={styles.zoom} aria-hidden="true">
                <Icon name="zoom" size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={galleryPhotos} index={open} onClose={() => setOpen(null)} />
    </div>
  );
}
