import { useToastMessage } from '../lib/toast';
import styles from './Toaster.module.css';

export function Toaster() {
  const message = useToastMessage();
  return (
    <div className={styles.toast} data-show={message !== null} role="status" aria-live="polite">
      {message}
    </div>
  );
}
