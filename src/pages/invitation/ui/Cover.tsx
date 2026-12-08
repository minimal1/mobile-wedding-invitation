import { formatWeddingDate, formatWeddingTime, fullName, weddingConfig } from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import styles from './Cover.module.css';

/** 1. 메인: 대표 사진 + 이름 + 일시/장소 */
export function Cover() {
  const { groom, bride, dateTime, venue } = weddingConfig;
  return (
    <header className={styles.cover}>
      <div className={styles.photo}>
        <PhotoImage photo={coverPhoto} variant="full" />
      </div>
      <div className={styles.info}>
        <p className={styles.eng}>We are getting married</p>
        <h1 className={styles.names}>
          {fullName(groom)}
          <span aria-label="그리고">🤍</span>
          {fullName(bride)}
        </h1>
        <p className={styles.when}>
          {formatWeddingDate(dateTime)} {formatWeddingTime(dateTime)}
          <br />
          {venue.name} {venue.hall}
        </p>
      </div>
    </header>
  );
}
