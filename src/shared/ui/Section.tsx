import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  /** 큰 제목. 줄바꿈은 배열로 (예: ['축하의 마음을', '전해 주세요']) */
  title?: string | string[];
  /** 제목 아래 보조 문구. 줄바꿈은 배열로 */
  sub?: string | string[];
  /** 배경 톤: 기본(흰 바탕) / band(옅은 하늘빛 띠) / blossom(옅은 꽃빛 띠) */
  tone?: 'default' | 'band' | 'blossom';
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
 * 구역 하나. 제목 > 보조 문구 > 본문 순서로 위계를 두고, 왼쪽 정렬로 읽기 쉽게 둡니다.
 * 제목 위 작은 머리말이나 스크롤 등장 효과는 두지 않습니다 (제목만으로 무엇인지 알 수 있게).
 */
export function Section({ title, sub, tone = 'default', className, children }: Props) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')} data-tone={tone}>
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
