import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  daysUntil,
  formatWeddingDate,
  formatWeddingTime,
  fullName,
  mapLinks,
  parentName,
  weddingConfig,
  type Person,
} from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import { ShareButtons } from '@/features/share-invitation';
import { ROUTES } from '@/shared/config';
import { copyText } from '@/shared/lib';
import { AccountList } from '@/widgets/account-list';
import styles from './ElderPage.module.css';

const SCALES = [
  { label: '보통', value: 1 },
  { label: '크게', value: 1.2 },
  { label: '아주 크게', value: 1.4 },
] as const;
const SCALE_KEY = 'elder-font-scale';

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      {children}
    </section>
  );
}

function FamilyLine({ person, role }: { person: Person; role: string }) {
  return (
    <p className={styles.family}>
      <span className={styles.parents}>
        {parentName(person.father)} · {parentName(person.mother)}
        <span className={styles.nowrap}>의 {person.relation}</span>
      </span>
      <span className={styles.person}>
        <small>{role}</small> {fullName(person)}
      </span>
    </p>
  );
}

/** 어르신용: 화려한 효과 없이 큰 글씨 · 높은 대비 · 큰 버튼으로 꼭 필요한 정보만 */
export function ElderPage() {
  const { groom, bride, dateTime, venue, transport, elderGreeting, accounts, kakaoAppKey } = weddingConfig;
  const dday = daysUntil(dateTime);
  const [scale, setScale] = useState<number>(() => Number(localStorage.getItem(SCALE_KEY)) || 1.2);

  useEffect(() => {
    localStorage.setItem(SCALE_KEY, String(scale));
  }, [scale]);

  return (
    <main className={styles.page} style={{ '--scale': scale } as CSSProperties}>
      <div className={styles.sizeBar} role="group" aria-label="글씨 크기">
        <span>글씨 크기</span>
        {SCALES.map((s) => (
          <button
            key={s.value}
            type="button"
            aria-pressed={scale === s.value}
            className={styles.sizeBtn}
            onClick={() => setScale(s.value)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <header className={styles.hero}>
        <div className={styles.cover}>
          <PhotoImage photo={coverPhoto} variant="full" />
        </div>
        <p className={styles.kicker}>결혼합니다</p>
        <h1 className={styles.names}>
          {fullName(groom)}
          <span className={styles.amp}>그리고</span>
          {fullName(bride)}
        </h1>
        <div className={styles.greeting}>
          {elderGreeting.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </header>

      <Card title="날짜와 시간">
        <p className={styles.huge}>{formatWeddingDate(dateTime)}</p>
        <p className={styles.huge}>{formatWeddingTime(dateTime)}</p>
        {dday > 0 && <p className={styles.note}>결혼식까지 {dday}일 남았습니다</p>}
      </Card>

      <Card title="예식 장소">
        <p className={styles.huge}>{venue.name}</p>
        <p className={styles.large}>{venue.hall}</p>
        <p className={styles.address}>{venue.address}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.action} onClick={() => copyText(venue.address, '주소가 복사되었습니다')}>
            주소 복사하기
          </button>
          {mapLinks(venue).map((m) => (
            <a key={m.key} className={styles.action} href={m.href} target="_blank" rel="noreferrer">
              {m.label}로 길찾기
            </a>
          ))}
          <a className={styles.action} href={`tel:${venue.tel}`}>
            예식장에 전화하기
          </a>
        </div>
      </Card>

      <Card title="오시는 길">
        <dl className={styles.directions}>
          {transport.map((t) => (
            <div key={t.title}>
              <dt>{t.title}</dt>
              {t.lines.map((l) => (
                <dd key={l}>{l}</dd>
              ))}
            </div>
          ))}
        </dl>
      </Card>

      <Card title="신랑 · 신부">
        <FamilyLine person={groom} role="신랑" />
        <FamilyLine person={bride} role="신부" />
        <div className={styles.actions}>
          <a className={styles.action} href={`tel:${groom.phone}`}>
            신랑에게 전화하기
          </a>
          <a className={styles.action} href={`tel:${bride.phone}`}>
            신부에게 전화하기
          </a>
        </div>
      </Card>

      <Card title="마음 전하실 곳">
        <AccountList accounts={accounts} size="large" />
      </Card>

      <div className={styles.bottom}>
        <ShareButtons
          path={ROUTES.elder}
          size="large"
          title="결혼식에 초대합니다"
          text={`${fullName(groom)} · ${fullName(bride)} 결혼식 안내`}
          kakaoAppKey={kakaoAppKey}
        />
        <Link to={ROUTES.friends} className={styles.switch}>
          사진이 있는 청첩장으로 보기
        </Link>
      </div>
    </main>
  );
}
