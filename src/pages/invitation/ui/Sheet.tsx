import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '@/shared/ui';
import styles from './Sheet.module.css';

interface Props {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * 카드 아래 버튼을 누르면 아래에서 올라오는 시트.
 * <dialog> 로 열어 포커스 가두기·Esc 닫기는 브라우저에 맡기고, 바깥(어두운 곳)을 누르면 닫힙니다.
 */
export function Sheet({ title, open, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    }
    if (!open && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="닫기">
            <Icon name="close" size={20} />
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
