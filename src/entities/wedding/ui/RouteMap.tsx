import type { Venue } from '../model/types';
import styles from './RouteMap.module.css';

interface Props {
  route: NonNullable<Venue['routeMap']>;
  className?: string;
}

/** 역 ─ 예식장 ─ 역 을 굵은 선(3px) 하나로 그린 약도. 친구용·큰 글씨 화면이 함께 씁니다 */
export function RouteMap({ route, className }: Props) {
  const { left, right } = route;
  return (
    <svg
      className={[styles.map, className].filter(Boolean).join(' ')}
      viewBox="0 0 358 80"
      role="img"
      aria-label={`${left.name}에서 ${left.note}, ${right.name}에서 ${right.note}`}
    >
      <line x1="20" y1="40" x2="338" y2="40" />
      <circle cx="20" cy="40" r="7" className={styles.stop} />
      <circle cx="179" cy="40" r="10" className={styles.here} />
      <circle cx="338" cy="40" r="7" className={styles.stop} />
      <text x="99" y="26">
        {left.note}
      </text>
      <text x="258" y="26">
        {right.note}
      </text>
      <text x="20" y="68">
        {left.name}
      </text>
      <text x="179" y="70" className={styles.hereLabel}>
        예식장
      </text>
      <text x="338" y="68">
        {right.name}
      </text>
    </svg>
  );
}
