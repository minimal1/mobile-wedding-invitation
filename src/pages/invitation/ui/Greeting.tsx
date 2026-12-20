import { weddingConfig } from '@/entities/wedding';
import styles from './Greeting.module.css';

/** 시트 '인사말': 큰 문장 + 보조 문구 + 본문 */
export function Greeting() {
  const { greetingTitle, greetingSub, greeting } = weddingConfig;
  return (
    <div>
      <p className={styles.lead}>{greetingTitle.join(' ')}</p>
      <p className={styles.sub}>{greetingSub.join(' ')}</p>
      <div className={styles.body}>
        {greeting.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
