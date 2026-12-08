import type { CSSProperties } from 'react';
import type { Photo } from '../model/types';
import styles from './PhotoImage.module.css';

interface Props {
  photo: Photo;
  variant: 'thumb' | 'full';
  className?: string;
  style?: CSSProperties;
}

/** 실제 사진이 있으면 <img>, 없으면 이름이 적힌 플레이스홀더 */
export function PhotoImage({ photo, variant, className, style }: Props) {
  const src = variant === 'thumb' ? (photo.thumb ?? photo.full) : photo.full;
  const cls = [styles.photo, className].filter(Boolean).join(' ');
  if (src) {
    return (
      <img
        className={cls}
        style={style}
        src={src}
        alt={photo.label}
        loading={variant === 'thumb' ? 'lazy' : 'eager'}
        decoding="async"
        draggable={false}
      />
    );
  }
  return (
    <div className={`${cls} ${styles.placeholder}`} style={style} role="img" aria-label={`${photo.label} 자리`}>
      <span>{photo.label}</span>
    </div>
  );
}
