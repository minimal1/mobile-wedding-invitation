import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  /** 영문 소제목 (예: Location) */
  eng?: string;
  /** 한글 제목 (예: 오시는 길) */
  title?: string;
  /** 배경 톤 */
  tone?: 'default' | 'primary' | 'secondary';
  className?: string;
  children: ReactNode;
}

/** 참고 레포의 section + .title-eng/.title-kor 구성. 스크롤하면 살짝 떠오릅니다 */
export function Section({ eng, title, tone = 'default', className, children }: Props) {
  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')} data-tone={tone}>
      {eng && <p className={styles.eng}>{eng}</p>}
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </section>
  );
}
