import { mapLinks, weddingConfig, type Venue } from '@/entities/wedding';
import { copyText } from '@/shared/lib';
import { Icon, Section } from '@/shared/ui';
import styles from './Location.module.css';

/** 역 ─ 예식장 ─ 역 을 굵은 선 하나로 그린 약도 */
function RouteMap({ route }: { route: NonNullable<Venue['routeMap']> }) {
  const { left, right } = route;
  return (
    <svg
      className={styles.map}
      viewBox="0 0 358 80"
      role="img"
      aria-label={`${left.name}에서 ${left.note}, ${right.name}에서 ${right.note}`}
    >
      <line x1="20" y1="40" x2="338" y2="40" />
      <circle cx="20" cy="40" r="7" className={styles.stop} />
      <circle cx="179" cy="40" r="10" className={styles.here} />
      <circle cx="338" cy="40" r="7" className={styles.stop} />
      <text x="99" y="26">
        {left.note}
      </text>
      <text x="258" y="26">
        {right.note}
      </text>
      <text x="20" y="68">
        {left.name}
      </text>
      <text x="179" y="70" className={styles.hereLabel}>
        예식장
      </text>
      <text x="338" y="68">
        {right.name}
      </text>
    </svg>
  );
}

/** 5. 오시는 길: 예식장 이름·주소 + 선 약도 + 지도 앱 버튼 + 교통편 목록 */
export function Location() {
  const { venue, transport } = weddingConfig;

  return (
    <Section title="오시는 길">
      <div className={styles.venue}>
        <p className={styles.venueName}>{venue.name}</p>
        <p className={styles.address}>{venue.address}</p>
        <a className={styles.tel} href={`tel:${venue.tel}`}>
          <Icon name="phone" size={16} />
          예식장 {venue.tel}
        </a>
      </div>

      {venue.routeMap && <RouteMap route={venue.routeMap} />}

      <div className={styles.buttons}>
        <button type="button" onClick={() => copyText(venue.address, '주소가 복사되었습니다')}>
          <Icon name="copy" />
          주소 복사
        </button>
        {mapLinks(venue).map((m) => (
          <a key={m.key} href={m.href} target="_blank" rel="noreferrer">
            {m.label}
            <Icon name="external" size={16} />
          </a>
        ))}
      </div>

      <dl className={styles.how}>
        {transport.map((t) => (
          <div key={t.title}>
            <dt>{t.title}</dt>
            <dd>
              {t.lines.map((l) => (
                <span key={l.text} className={styles.line}>
                  {l.text}
                  {l.sub && <span className={styles.sub}>{l.sub}</span>}
                </span>
              ))}
              {t.notes?.map((n) => (
                <small key={n}>{n}</small>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
