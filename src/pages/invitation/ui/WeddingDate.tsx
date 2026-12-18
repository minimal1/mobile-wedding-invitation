import { daysUntil, formatShortDate, formatWeddingTime, monthOf, weddingConfig } from '@/entities/wedding';
import { useNow } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './WeddingDate.module.css';

/** 3. 예식 일시 + 남은 날 (짙은 띠) */
export function WeddingDate() {
  const { dateTime, venue } = weddingConfig;
  const now = useNow(60_000);
  const left = daysUntil(dateTime, new Date(now));
  const { year } = monthOf(dateTime);

  return (
    <Section
      eyebrow="예식 일시"
      title={[formatShortDate(dateTime), `${formatWeddingTime(dateTime)}.`]}
      sub={`${year}년, ${venue.name}`}
      tone="deep"
    >
      {left >= 0 && (
        <p className={styles.count}>
          <b>{left > 0 ? `${left}일` : '오늘'}</b>
          <span>{left > 0 ? '결혼식까지 남은 날' : '결혼합니다'}</span>
        </p>
      )}
    </Section>
  );
}
