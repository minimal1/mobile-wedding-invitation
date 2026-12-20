import { formatWeddingDate, formatWeddingTime, weddingConfig } from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import styles from './Cover.module.css';

/** 1. 표지: 신랑 / 신부 이름 → 여백을 둔 사진 → 일시·장소 (종이 청첩장 첫 장처럼) */
export function Cover() {
  const { groom, bride, dateTime, venue } = weddingConfig;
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

      <div className={styles.photoWrap}>
        <PhotoImage photo={coverPhoto} variant="full" className={styles.photo} />
      </div>

      <p className={styles.when}>
        {formatWeddingDate(dateTime)} {formatWeddingTime(dateTime)}
      </p>
      <p className={styles.where}>{venue.name}</p>
      <p className={styles.address}>{venue.address}</p>
    </header>
  );
}
