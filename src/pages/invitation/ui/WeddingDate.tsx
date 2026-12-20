import { daysUntil, formatWeddingTime, monthOf, weddingConfig } from '@/entities/wedding';
import { useNow } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './WeddingDate.module.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 3. 예식 일시: 그달 달력(식 날만 홍색 동그라미) + 남은 날 */
export function WeddingDate() {
  const { dateTime } = weddingConfig;
  const now = useNow(60_000);
  const left = daysUntil(dateTime, new Date(now));
  const { year, month, day, firstWeekday, daysInMonth } = monthOf(dateTime);
  const weekday = WEEKDAYS[(firstWeekday + day - 1) % 7];
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <Section title={`${year}년 ${month}월 ${day}일`} sub={`${weekday}요일 ${formatWeddingTime(dateTime)}`}>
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
