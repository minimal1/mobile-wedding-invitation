import { daysUntil, formatWeddingDate, formatWeddingTime, monthOf, msUntil, weddingConfig } from '@/entities/wedding';
import { useNow } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './WeddingCalendar.module.css';

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

function Calendar() {
  const { year, month, day, firstWeekday, daysInMonth } = monthOf(weddingConfig.dateTime);
  const cells = [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  return (
    <div className={styles.calendar}>
      <p className={styles.month}>
        {year}. {String(month).padStart(2, '0')}
      </p>
      <div className={styles.grid} role="grid" aria-label={`${year}년 ${month}월 달력`}>
        {WEEK.map((w) => (
          <span key={w} className={styles.week}>
            {w}
          </span>
        ))}
        {cells.map((d, i) => (
          <span
            key={i}
            className={styles.cell}
            data-sunday={i % 7 === 0}
            data-wedding={d === day}
            aria-current={d === day ? 'date' : undefined}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}

function Countdown() {
  const { dateTime } = weddingConfig;
  const now = useNow();
  const ms = msUntil(dateTime, now);
  const dday = daysUntil(dateTime, new Date(now));
  const units = [
    { label: 'Days', value: Math.floor(ms / 86_400_000) },
    { label: 'Hours', value: Math.floor(ms / 3_600_000) % 24 },
    { label: 'Mins', value: Math.floor(ms / 60_000) % 60 },
    { label: 'Secs', value: Math.floor(ms / 1000) % 60 },
  ];
  return (
    <>
      <div className={styles.countdown} aria-hidden={ms === 0}>
        {units.map((u) => (
          <div key={u.label} className={styles.unit}>
            <b>{String(u.value).padStart(2, '0')}</b>
            <span>{u.label}</span>
          </div>
        ))}
      </div>
      <p className={styles.dday}>
        {dday > 0 ? (
          <>
            결혼식이 <em>{dday}일</em> 남았습니다
          </>
        ) : dday === 0 ? (
          <>
            오늘, <em>결혼합니다</em>
          </>
        ) : (
          <>저희 결혼식에 와 주셔서 감사합니다</>
        )}
      </p>
    </>
  );
}

/** 3. 달력 + D-Day 카운트다운 */
export function WeddingCalendar() {
  const { dateTime } = weddingConfig;
  return (
    <Section eng="Wedding Day" tone="secondary">
      <p className={styles.date}>
        {formatWeddingDate(dateTime)}
        <br />
        {formatWeddingTime(dateTime)}
      </p>
      <Calendar />
      <Countdown />
    </Section>
  );
}
