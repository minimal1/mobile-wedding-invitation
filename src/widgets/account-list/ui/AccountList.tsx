import type { Account } from '@/entities/wedding';
import { copyText } from '@/shared/lib';
import { Icon } from '@/shared/ui';
import styles from './AccountList.module.css';

interface Props {
  accounts: { groom: Account[]; bride: Account[] };
}

/**
 * 신랑측/신부측 계좌 아코디언 (참고 레포의 accordion).
 * <details name> 으로 하나만 열리고, 높이 애니메이션은 CSS(interpolate-size)로 처리합니다.
 */
export function AccountList({ accounts }: Props) {
  const groups = [
    { key: 'groom', title: '신랑 측', list: accounts.groom },
    { key: 'bride', title: '신부 측', list: accounts.bride },
  ];

  return (
    <div className={styles.list}>
      {groups.map((g) => (
        <details key={g.key} name="accounts" className={styles.group} data-side={g.key}>
          <summary className={styles.summary}>
            {g.title}
            <span className={styles.open}>
              <span className={styles.openLabel}>계좌 보기</span>
              <span className={styles.chevron} aria-hidden>
                <Icon name="chevron" size={18} />
              </span>
            </span>
          </summary>
          <ul className={styles.items}>
            {g.list.map((a) => (
              <li key={`${g.key}-${a.relation}`} className={styles.item}>
                <div>
                  <p className={styles.who}>
                    {a.relation} <b>{a.holder}</b>
                  </p>
                  <p className={styles.num}>
                    {a.bank} {a.number}
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.copy}
                  onClick={() => copyText(`${a.bank} ${a.number}`, '계좌번호가 복사되었습니다')}
                  aria-label={`${a.relation} ${a.holder} 계좌번호 복사`}
                >
                  <Icon name="copy" size={16} />
                  복사
                </button>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
