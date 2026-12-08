import { Link } from 'react-router';
import { formatWeddingDate, fullName, weddingConfig } from '@/entities/wedding';
import { ShareButtons } from '@/features/share-invitation';
import { ROUTES } from '@/shared/config';
import { Petals, Section } from '@/shared/ui';
import { AccountList } from '@/widgets/account-list';
import { BgmToggle } from './BgmToggle';
import { Cover } from './Cover';
import { Gallery } from './Gallery';
import { Greeting } from './Greeting';
import styles from './InvitationPage.module.css';
import { Location } from './Location';
import { WeddingCalendar } from './WeddingCalendar';

/**
 * 친구용 청첩장. mobile-wedding-card-skill 의 섹션 순서를 따릅니다.
 * 메인 → 인사말 → 달력/D-Day → 갤러리 → 오시는 길 → 계좌 → 공유
 * (RSVP·방명록은 백엔드가 필요해 제외)
 */
export function InvitationPage() {
  const { theme, groom, bride, dateTime, accounts, bgm, kakaoAppKey, petals } = weddingConfig;
  const names = `${fullName(groom)} ♥ ${fullName(bride)}`;

  return (
    <main className={styles.page} data-theme={theme}>
      {petals && <Petals />}
      {bgm && <BgmToggle src={bgm} />}

      <Cover />
      <Greeting />
      <WeddingCalendar />
      <Gallery />
      <Location />

      <Section eng="Account" title="마음 전하실 곳" tone="secondary">
        <p className={styles.note}>
          참석이 어려우신 분들을 위해 기재했습니다.
          <br />
          너그러운 마음으로 양해 부탁드립니다.
        </p>
        <AccountList accounts={accounts} />
      </Section>

      <Section eng="Share" title="청첩장 공유하기">
        <ShareButtons
          path={ROUTES.friends}
          title={`${names} 결혼합니다`}
          text={formatWeddingDate(dateTime)}
          kakaoAppKey={kakaoAppKey}
        />
      </Section>

      <footer className={styles.footer}>
        <Link to={ROUTES.elder} className={styles.elderLink}>
          큰 글씨로 보기
        </Link>
        <p>
          {names}
          <br />
          Thank you for celebrating with us
        </p>
      </footer>
    </main>
  );
}
