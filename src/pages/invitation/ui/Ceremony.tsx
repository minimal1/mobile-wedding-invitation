import { weddingConfig } from '@/entities/wedding';
import { Section } from '@/shared/ui';
import styles from './Ceremony.module.css';

/** 6. 식순: 전통혼례 홀기의 큰 절차를 번호와 한 줄 설명으로 (차례가 있는 내용이라 번호를 둡니다).
 * 그 아래에 커피차 같은 작은 안내 카드를 한 장 둡니다 */
export function Ceremony() {
  const { ceremony, ceremonyNote, venue } = weddingConfig;
  if (ceremony.length === 0) return null;
  return (
    <Section label="식순" title="혼례 순서" sub={`${venue.name}에서 전통 혼례로 진행돼요`}>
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
      {ceremonyNote && <p className={styles.note}>{ceremonyNote}</p>}
    </Section>
  );
}
