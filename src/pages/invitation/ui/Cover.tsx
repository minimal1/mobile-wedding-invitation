import { formatWeddingDate, formatWeddingTime, weddingConfig } from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import styles from './Cover.module.css';

/** 1. 표지: 위에는 사진을 그대로(어두운 그늘 없이), 아래 밝은 바탕에 이름·일시·장소 */
export function Cover() {
  const { groom, bride, dateTime, venue } = weddingConfig;
  return (
    <header className={styles.cover}>
      <div className={styles.photoWrap}>
        <PhotoImage photo={coverPhoto} variant="full" className={styles.photo} />
      </div>
      <div className={styles.text}>
        <h1 className={styles.title}>
          {groom.firstName} 그리고 {bride.firstName},
          <br />
          결혼합니다
        </h1>
        <p className={styles.when}>
          {formatWeddingDate(dateTime)} {formatWeddingTime(dateTime)}
        </p>
        <p className={styles.where}>{venue.name}</p>
      </div>
    </header>
  );
}
