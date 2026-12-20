import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  /** 제목 위 작은 영문 소제목 (예: INVITATION) */
  en?: string;
  /** 제목. 줄바꿈은 배열로 */
  title?: string | string[];
  /** 제목 아래 보조 문구. 줄바꿈은 배열로 */
  sub?: string | string[];
  className?: string;
  children?: ReactNode;
}

/** 배열을 <br /> 로 이어 붙입니다 */
export function Lines({ lines }: { lines: string | string[] }) {
  const list = Array.isArray(lines) ? lines : [lines];
  return list.map((l, i) => (
    <span key={`${i}-${l}`}>
      {i > 0 && <br />}
      {l}
    </span>
  ));
}

/**
 * 구역 하나. 종이 청첩장처럼 가운데 정렬, 작은 영문 소제목 + 명조 제목, 구역 사이는 넓게.
 * 글자 크기 차이는 작게 둡니다 (영문 13 > 제목 20 > 본문 16).
 */
export function Section({ en, title, sub, className, children }: Props) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')}>
      {en && (
        <p className={styles.en} aria-hidden="true">
          {en}
        </p>
      )}
      {title && (
        <h2 className={styles.title}>
          <Lines lines={title} />
        </h2>
      )}
      {sub && (
        <p className={styles.sub}>
          <Lines lines={sub} />
        </p>
      )}
      {children}
    </section>
  );
}
