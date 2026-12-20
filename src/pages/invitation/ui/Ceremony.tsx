import { weddingConfig } from '@/entities/wedding';
import styles from './Ceremony.module.css';

/** 시트 '혼례 순서': 전통혼례 홀기의 큰 절차를 번호와 한 줄 설명으로 (차례가 있는 내용이라 번호를 둡니다) */
export function Ceremony() {
  const { ceremony, venue } = weddingConfig;
  return (
    <div>
      <p className={styles.sub}>{venue.name}에서 전통 혼례로 진행돼요</p>
      <ol className={styles.steps}>
        {ceremony.map((s, i) => (
          <li key={s.title}>
            <span className={styles.num} aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <p className={styles.title}>{s.title}</p>
              <p className={styles.desc}>{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
