import { formatWeddingDate, weddingConfig } from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import styles from './Cover.module.css';

/** 1. 표지: 화면을 채우는 사진 + 흐르는 곡선 한 줄 + 아래쪽 글씨 */
export function Cover() {
  const { groom, bride, dateTime, venue } = weddingConfig;
  return (
    <header className={styles.cover}>
      <PhotoImage photo={coverPhoto} variant="full" className={styles.photo} />
      <svg className={styles.curve} viewBox="0 0 430 120" aria-hidden="true">
        <path d="M-10 90 C 90 20, 170 20, 210 60 S 330 110, 440 30" />
      </svg>
      <div className={styles.text}>
        <p className={styles.eyebrow}>{formatWeddingDate(dateTime)}</p>
        <h1 className={styles.title}>
          {groom.firstName} 그리고 {bride.firstName},
          <br />
          결혼합니다.
        </h1>
        <p className={styles.sub}>{venue.name}</p>
      </div>
    </header>
  );
}
