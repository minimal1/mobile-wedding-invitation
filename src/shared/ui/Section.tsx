import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  /** 작은 머리말 (예: 오시는 길) */
  eyebrow?: string;
  /** 큰 제목. 줄바꿈은 배열로 (예: ['세종대왕기념관', '궁중의례원']) */
  title?: string | string[];
  /** 제목 아래 회색 보조 문구. 줄바꿈은 배열로 */
  sub?: string | string[];
  /** 배경 톤: 기본(오프화이트) / band(한 톤 진한 띠) / deep(짙은 띠) */
  tone?: 'default' | 'band' | 'deep';
  /** large: 큰 글씨 화면용. 글씨 크기를 페이지 글씨(em)에 맞춰 키웁니다 */
  size?: 'normal' | 'large';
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
 * 구역 하나. 애플 홈페이지처럼 머리말 > 제목 > 보조 문구 > 본문 순서로 위계를 둡니다.
 * 스크롤하면 살짝 떠오릅니다.
 */
export function Section({ eyebrow, title, sub, tone = 'default', size = 'normal', className, children }: Props) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')} data-tone={tone} data-size={size}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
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
