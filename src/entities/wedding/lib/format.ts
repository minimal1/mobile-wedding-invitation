const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 한국시간 기준 날짜 파츠 */
function kstParts(iso: string) {
  const d = new Date(new Date(iso).getTime() + 9 * 60 * 60 * 1000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    weekday: WEEKDAYS[d.getUTCDay()],
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
  };
}

export function formatWeddingDate(iso: string) {
  const p = kstParts(iso);
  return `${p.year}년 ${p.month}월 ${p.day}일 ${p.weekday}요일`;
}

export function formatWeddingTime(iso: string) {
  const p = kstParts(iso);
  const ampm = p.hour < 12 ? '오전' : '오후';
  const h = p.hour % 12 === 0 ? 12 : p.hour % 12;
  return `${ampm} ${h}시${p.minute ? ` ${p.minute}분` : ''}`;
}

export function formatDotDate(iso: string) {
  const p = kstParts(iso);
  return `${p.year}. ${String(p.month).padStart(2, '0')}. ${String(p.day).padStart(2, '0')}. ${p.weekday.toUpperCase()}`;
}

/** 연도 없이: 4월 24일 토요일 */
export function formatShortDate(iso: string) {
  const p = kstParts(iso);
  return `${p.month}월 ${p.day}일 ${p.weekday}요일`;
}

/** 식까지 남은 날 (당일 0, 지나면 음수) */
export function daysUntil(iso: string, now = new Date()) {
  const p = kstParts(iso);
  const n = kstParts(now.toISOString());
  const a = Date.UTC(p.year, p.month - 1, p.day);
  const b = Date.UTC(n.year, n.month - 1, n.day);
  return Math.round((a - b) / 86_400_000);
}

/** 달력 그리기용: 식 당일이 속한 달의 정보 (한국시간) */
export function monthOf(iso: string) {
  const p = kstParts(iso);
  const firstWeekday = new Date(Date.UTC(p.year, p.month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(p.year, p.month, 0)).getUTCDate();
  return { year: p.year, month: p.month, day: p.day, firstWeekday, daysInMonth };
}

/** 식까지 남은 시간(ms). 지나면 0 */
export function msUntil(iso: string, now = Date.now()) {
  return Math.max(0, new Date(iso).getTime() - now);
}
