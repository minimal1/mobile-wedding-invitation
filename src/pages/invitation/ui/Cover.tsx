import { useState } from 'react';
import { formatWeddingDate, formatWeddingTime, weddingConfig } from '@/entities/wedding';
import { coverPhoto, coverViewer, PhotoImage } from '@/entities/photo';
import { Lightbox } from './Lightbox';
import styles from './Cover.module.css';

/** 1. 표지: 신랑 / 신부 이름 → 여백을 둔 사진 → 일시·장소 (종이 청첩장 첫 장처럼) */
export function Cover() {
  const { groom, bride, dateTime, venue } = weddingConfig;
  const [open, setOpen] = useState<number | null>(null);
  return (
    <header className={styles.cover}>
      <h1 className={styles.names}>
        <span className={styles.person}>
          <small>신랑</small>
          {groom.lastName}
          {groom.firstName}
        </span>
        <span className={styles.slash} aria-hidden="true" />
        <span className={styles.person}>
          <small>신부</small>
          {bride.lastName}
          {bride.firstName}
        </span>
        <span className="sr-only"> 결혼합니다</span>
      </h1>

      <button type="button" className={styles.photoWrap} onClick={() => setOpen(coverViewer.start)} aria-label="표지 사진 크게 보기">
        <PhotoImage photo={coverPhoto} variant="full" className={styles.photo} />
      </button>
      <Lightbox photos={coverViewer.photos} index={open} onClose={() => setOpen(null)} />

      <p className={styles.when}>
        {formatWeddingDate(dateTime)} {formatWeddingTime(dateTime)}
      </p>
      <p className={styles.where}>{venue.name}</p>
      <p className={styles.address}>{venue.address}</p>
    </header>
  );
}
