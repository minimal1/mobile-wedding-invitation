import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import {
  daysUntil,
  formatShortDate,
  formatWeddingDate,
  formatWeddingTime,
  fullName,
  mapLinks,
  monthOf,
  parentName,
  RouteMap,
  weddingConfig,
  type Person,
} from '@/entities/wedding';
import { coverPhoto, PhotoImage } from '@/entities/photo';
import { ShareButtons } from '@/features/share-invitation';
import { ROUTES } from '@/shared/config';
import { copyText } from '@/shared/lib';
import { Section } from '@/shared/ui';
import { AccountList } from '@/widgets/account-list';
import styles from './ElderPage.module.css';

const SCALES = [
  { label: '보통', value: 1 },
  { label: '크게', value: 1.2 },
  { label: '아주 크게', value: 1.4 },
] as const;
const SCALE_KEY = 'elder-font-scale';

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

/**
 * 어르신용 큰 글씨 화면. 친구용과 같은 색·글꼴·구역 위계(머리말 > 큰 제목 > 보조 문구)를 쓰되,
 * 글씨는 3단계로 키울 수 있고 버튼은 크게, 꼭 필요한 정보만 둡니다.
 */
export function ElderPage() {
  const { groom, bride, dateTime, venue, transport, elderGreeting, accounts, kakaoAppKey } = weddingConfig;
  const dday = daysUntil(dateTime);
  const { year } = monthOf(dateTime);
  const [place, ...rest] = venue.name.split(' ');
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

      <header className={styles.cover}>
        <PhotoImage photo={coverPhoto} variant="full" className={styles.photo} />
        <div className={styles.coverText}>
          <p className={styles.eyebrow}>{formatWeddingDate(dateTime)}</p>
          <h1 className={styles.names}>
            {fullName(groom)} 그리고
            <br />
            {fullName(bride)}, 결혼합니다
          </h1>
        </div>
      </header>

      <Section size="large" eyebrow="초대합니다" title="신랑 · 신부">
        <div className={styles.greeting}>
          {elderGreeting.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <div className={styles.families}>
          <FamilyLine person={groom} role="신랑" />
          <FamilyLine person={bride} role="신부" />
        </div>
        <div className={styles.actions}>
          <a className={styles.action} href={`tel:${groom.phone}`}>
            신랑에게 전화하기
          </a>
          <a className={styles.action} href={`tel:${bride.phone}`}>
            신부에게 전화하기
          </a>
        </div>
      </Section>

      <Section
        size="large"
        tone="deep"
        eyebrow="날짜와 시간"
        title={[formatShortDate(dateTime), formatWeddingTime(dateTime)]}
        sub={`${year}년`}
      >
        {dday > 0 && (
          <p className={styles.count}>
            <b>{dday}일</b>
            <span>결혼식까지 남은 날</span>
          </p>
        )}
      </Section>

      <Section size="large" eyebrow="예식 장소" title={rest.length ? [place, rest.join(' ')] : place} sub={venue.address}>
        {venue.routeMap && <RouteMap route={venue.routeMap} className={styles.map} />}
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
      </Section>

      <Section size="large" tone="band" eyebrow="오시는 길" title="이렇게 오세요">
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
      </Section>

      <Section size="large" eyebrow="마음 전하실 곳" title="축하의 마음을 전해 주세요">
        <div className={`${styles.block} ${styles.accounts}`}>
          <AccountList accounts={accounts} size="large" />
        </div>
      </Section>

      <Section size="large" tone="band" eyebrow="공유하기" title="청첩장 보내기">
        <div className={`${styles.block} ${styles.share}`}>
          <ShareButtons
            path={ROUTES.elder}
            size="large"
            title="결혼식에 초대합니다"
            text={`${fullName(groom)} · ${fullName(bride)} 결혼식 안내`}
            kakaoAppKey={kakaoAppKey}
          />
        </div>
        <Link to={ROUTES.friends} className={styles.switch}>
          사진이 있는 청첩장으로 보기
        </Link>
      </Section>
    </main>
  );
}
