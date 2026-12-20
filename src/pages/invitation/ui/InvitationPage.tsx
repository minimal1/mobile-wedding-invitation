import { useState, type ReactNode } from 'react';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import {
  daysUntil,
  formatWeddingDate,
  formatWeddingTime,
  fullName,
  monthOf,
  parentName,
  weddingConfig,
  type Person,
} from '@/entities/wedding';
import { ShareButtons } from '@/features/share-invitation';
import { ROUTES } from '@/shared/config';
import { useNow } from '@/shared/lib';
import { Icon, Petals, type IconName } from '@/shared/ui';
import { AccountList } from '@/widgets/account-list';
import { BgmToggle } from './BgmToggle';
import { Ceremony } from './Ceremony';
import { Gallery } from './Gallery';
import { Greeting } from './Greeting';
import styles from './InvitationPage.module.css';
import { Location } from './Location';
import { Sheet } from './Sheet';

type SheetKey = 'greeting' | 'way' | 'photos' | 'order' | 'gift' | 'share';

const TABS: { key: SheetKey; label: string; icon: IconName }[] = [
  { key: 'greeting', label: '인사말', icon: 'mail' },
  { key: 'way', label: '오시는 길', icon: 'pin' },
  { key: 'photos', label: '사진', icon: 'image' },
  { key: 'order', label: '혼례 순서', icon: 'list' },
  { key: 'gift', label: '마음 전하기', icon: 'gift' },
];

const TITLES: Record<SheetKey, string> = {
  greeting: '인사말',
  way: '오시는 길',
  photos: '사진',
  order: '혼례 순서',
  gift: '마음 전하실 곳',
  share: '청첩장 공유하기',
};

function ParentsRow({ person, side }: { person: Person; side: 'groom' | 'bride' }) {
  return (
    <p className={styles.parentsRow} data-side={side}>
      {parentName(person.father)} · {parentName(person.mother)}
      <span className={styles.relation}>의 {person.relation}</span>
      <b>{person.firstName}</b>
    </p>
  );
}

/**
 * 청첩장: 종이 청첩장처럼 화면 한 장에 사진·이름·일시·장소·혼주만 담고,
 * 나머지(인사말, 오시는 길, 사진, 혼례 순서, 마음 전하기, 공유)는 아래 버튼을 누르면 시트로 펼쳐집니다.
 */
export function InvitationPage() {
  const { theme, groom, bride, dateTime, venue, accounts, bgm, kakaoAppKey, petals } = weddingConfig;
  const [sheet, setSheet] = useState<SheetKey | null>(null);
  const now = useNow(60_000);
  const left = daysUntil(dateTime, new Date(now));
  const { year, month, day } = monthOf(dateTime);
  const weekday = formatWeddingDate(dateTime).split(' ').at(-1);
  const time = formatWeddingTime(dateTime);
  const names = `${fullName(groom)} ♥ ${fullName(bride)}`;

  const content: Record<SheetKey, ReactNode> = {
    greeting: <Greeting />,
    way: <Location />,
    photos: <Gallery />,
    order: <Ceremony />,
    gift: (
      <div>
        <p className={styles.sheetSub}>참석이 어려우신 분들을 위해 계좌를 함께 안내드려요.</p>
        <div className={styles.sheetBlock}>
          <AccountList accounts={accounts} />
        </div>
      </div>
    ),
    share: (
      <div>
        <p className={styles.sheetSub}>소식을 함께 나눠 주세요.</p>
        <div className={styles.sheetBlock}>
          <ShareButtons
            path={ROUTES.friends}
            title={`${names} 결혼합니다`}
            text={formatWeddingDate(dateTime)}
            kakaoAppKey={kakaoAppKey}
          />
        </div>
      </div>
    ),
  };

  return (
    <main className={styles.page} data-theme={theme}>
      {petals && <Petals />}
      {bgm && <BgmToggle src={bgm} />}

      <article className={styles.card}>
        <div className={styles.photo}>
          <PhotoImage photo={coverPhoto} variant="full" />
          <button
            type="button"
            className={styles.share}
            onClick={() => setSheet('share')}
            aria-haspopup="dialog"
            aria-label="청첩장 공유하기"
          >
            <Icon name="share" size={20} />
          </button>
        </div>

        <div className={styles.info}>
          <h1 className={styles.names}>
            {groom.firstName} 그리고 {bride.firstName},
            <br />
            결혼합니다
          </h1>

          <p className={styles.when} aria-label={`${year}년 ${month}월 ${day}일 ${weekday} ${time}`}>
            <b aria-hidden="true">
              {month}.{day}
            </b>
            <span aria-hidden="true">
              {weekday} {time}
              <br />
              {year}년{left > 0 ? `, ${left}일 남았어요` : left === 0 ? ', 오늘이에요' : ''}
            </span>
          </p>
          <p className={styles.venue}>{venue.name}</p>

          <div className={styles.parents} aria-label="혼주 소개">
            <ParentsRow person={groom} side="groom" />
            <ParentsRow person={bride} side="bride" />
          </div>
        </div>

        <nav className={styles.tabs} aria-label="청첩장 펼쳐 보기">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={sheet === t.key}
              onClick={() => setSheet(t.key)}
            >
              <Icon name={t.icon} size={22} />
              {t.label}
            </button>
          ))}
        </nav>
      </article>

      <Sheet title={sheet ? TITLES[sheet] : ''} open={sheet !== null} onClose={() => setSheet(null)}>
        {sheet && content[sheet]}
      </Sheet>
    </main>
  );
}
