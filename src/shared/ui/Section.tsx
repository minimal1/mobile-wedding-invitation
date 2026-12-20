import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  /** 제목. 줄바꿈은 배열로 (예: ['축하의 마음을', '전해 주세요']) */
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
 * 구역 하나. 브런치 글처럼 한 장의 종이 위에서 왼쪽 정렬로 이어지고, 구역마다 바탕색을 바꾸지 않습니다
 * (띠가 번갈아 나오면 슬라이드를 넘기는 느낌이 나서). 제목 > 보조 문구 > 본문 순서의 위계만 둡니다.
 */
export function Section({ title, sub, className, children }: Props) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')}>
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
