import type { CSSProperties } from 'react';
import styles from './Petals.module.css';

const COUNT = 14;

/** 결정적 의사난수 (렌더할 때마다 위치가 바뀌지 않도록) */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const petals = Array.from({ length: COUNT }, (_, i) => ({
  left: `${rand(i, 1) * 100}%`,
  size: `${10 + rand(i, 2) * 8}px`,
  duration: `${9 + rand(i, 3) * 8}s`,
  delay: `${-rand(i, 4) * 16}s`,
  drift: `${(rand(i, 5) - 0.5) * 120}px`,
  spin: `${360 + rand(i, 6) * 360}deg`,
}));

/** 참고 레포의 petals.js 를 CSS 애니메이션만으로. 움직임 줄이기 설정이면 숨김 */
export function Petals() {
  return (
    <div className={styles.layer} aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className={styles.petal}
          style={
            {
              left: p.left,
              '--size': p.size,
              '--drift': p.drift,
              '--spin': p.spin,
              animationDuration: p.duration,
              animationDelay: p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
