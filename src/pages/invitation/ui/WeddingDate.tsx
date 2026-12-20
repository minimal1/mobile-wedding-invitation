import { daysUntil, formatWeddingTime, monthOf, weddingConfig } from '@/entities/wedding';
import { useNow } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './WeddingDate.module.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/**
 * 3. 예식 일시 + 남은 날 (옅은 꽃빛 띠).
 * 이 페이지에서 가장 크게 보이는 한 가지: 홍색 큰 숫자 날짜.
 */
export function WeddingDate() {
  const { dateTime, venue } = weddingConfig;
  const now = useNow(60_000);
  const left = daysUntil(dateTime, new Date(now));
  const { year, month, day } = monthOf(dateTime);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const time = formatWeddingTime(dateTime);

  return (
    <Section tone="blossom" className={styles.section}>
      <h2 className={styles.date} aria-label={`${month}월 ${day}일 ${weekday}요일 ${time}`}>
        <span className={styles.big} aria-hidden="true">
          {month}.{day}
        </span>
        <span className={styles.when} aria-hidden="true">
          {weekday}요일 {time}
        </span>
      </h2>
      <p className={styles.where}>
        {year}년, {venue.name}
      </p>
      {left >= 0 && (
        <p className={styles.count}>
          {left > 0 ? (
            <>
              결혼식까지 <b>{left}일</b> 남았어요
            </>
          ) : (
            <b>오늘 결혼합니다</b>
          )}
        </p>
      )}
    </Section>
  );
}
