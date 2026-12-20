import { daysUntil, formatWeddingTime, monthOf, msUntil, weddingConfig } from '@/entities/wedding';
import { useNow } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './WeddingDate.module.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const pad = (n: number) => String(n).padStart(2, '0');

/** 3. 예식 일시: 날짜 → 그달 달력(식 날 옅은 연지빛 동그라미) → 남은 시간(일 : 시간 : 분 : 초) */
export function WeddingDate() {
  const { dateTime, groom, bride } = weddingConfig;
  const now = useNow(1000);
  const left = daysUntil(dateTime, new Date(now));
  const ms = msUntil(dateTime, now);
  const { year, month, day, firstWeekday, daysInMonth } = monthOf(dateTime);
  const weekday = WEEKDAYS[(firstWeekday + day - 1) % 7];
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const parts = [
    { label: '일', value: Math.floor(ms / 86_400_000) },
    { label: '시간', value: Math.floor(ms / 3_600_000) % 24 },
    { label: '분', value: Math.floor(ms / 60_000) % 60 },
    { label: '초', value: Math.floor(ms / 1000) % 60 },
  ];

  return (
    <Section title={`${year}. ${pad(month)}. ${pad(day)}`} sub={`${weekday}요일 ${formatWeddingTime(dateTime)}`} className={styles.section}>
      <table className={styles.calendar} aria-label={`${year}년 ${month}월 달력`}>
        <thead>
          <tr>
            {WEEKDAYS.map((w, i) => (
              <th key={w} scope="col" data-sun={i === 0 || undefined}>
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil(cells.length / 7) }, (_, r) => (
            <tr key={r}>
              {cells.slice(r * 7, r * 7 + 7).map((d, c) => (
                <td key={c} data-sun={c === 0 || undefined}>
                  {d === day ? (
                    <b className={styles.day} aria-label={`${d}일 결혼식`}>
                      {d}
                    </b>
                  ) : (
                    d
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {ms > 0 && (
        <div className={styles.countdown} aria-hidden="true">
          {parts.map((p, i) => (
            <span key={p.label} className={styles.part}>
              {i > 0 && <i>:</i>}
              <span>
                <small>{p.label}</small>
                {i === 0 ? p.value : pad(p.value)}
              </span>
            </span>
          ))}
        </div>
      )}
      {left >= 0 && (
        <p className={styles.count}>
          {left > 0 ? (
            <>
              {groom.firstName}, {bride.firstName}의 결혼식이 <b>{left}</b>일 남았습니다
            </>
          ) : (
            <b>오늘 결혼합니다</b>
          )}
        </p>
      )}
    </Section>
  );
}
