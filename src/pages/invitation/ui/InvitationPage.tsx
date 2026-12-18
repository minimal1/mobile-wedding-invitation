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
import { WeddingDate } from './WeddingDate';

/**
 * 친구용 청첩장. 장식은 줄이고 여백을 넉넉히 둔 구성입니다.
 * 표지 → 인사말·혼주 → 예식 일시·남은 날 → 갤러리 → 오시는 길 → 계좌 → 공유
 * (RSVP·방명록은 넣지 않음)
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
      <WeddingDate />
      <Gallery />
      <Location />

      <Section
        eyebrow="마음 전하실 곳"
        title={['축하의 마음을', '전해 주세요.']}
        sub={['참석이 어려우신 분들을 위해', '계좌를 함께 안내드려요.']}
        tone="band"
      >
        <div className={styles.block}>
          <AccountList accounts={accounts} />
        </div>
      </Section>

      <Section eyebrow="공유하기" title="청첩장 공유하기" sub="소식을 함께 나눠 주세요.">
        <div className={styles.block}>
          <ShareButtons
            path={ROUTES.friends}
            title={`${names} 결혼합니다`}
            text={formatWeddingDate(dateTime)}
            kakaoAppKey={kakaoAppKey}
          />
        </div>
      </Section>

      <footer className={styles.footer}>
        <p className={styles.footerNames}>
          {groom.firstName} 그리고 {bride.firstName}
        </p>
        <p className={styles.footerDate}>{formatWeddingDate(dateTime).replace(/ \S+요일$/, '')}</p>
        <Link to={ROUTES.elder} className={styles.elderLink}>
          큰 글씨로 보기
        </Link>
      </footer>
    </main>
  );
}
