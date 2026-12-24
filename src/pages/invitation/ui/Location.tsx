import type { CSSProperties } from 'react';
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

/** 노선 색 점: 지하철·버스 노선은 실제 노선 색으로, 나머지는 회색 */
const LINE_COLORS: [RegExp, string][] = [
  [/^1호선/, '#0052a4'],
  [/^6호선/, '#cd7c2f'],
  [/^간선/, '#3d5bab'],
  [/^지선/, '#53b332'],
];
const lineColor = (text: string) => LINE_COLORS.find(([re]) => re.test(text))?.[1];

/** 5. 오시는 길: 예식장 이름·주소 → 선 약도 → 주소 복사·지도 앱 → 교통편 (교통편만 왼쪽 정렬) */
export function Location() {
  const { venue, transport } = weddingConfig;

  return (
    <Section label="길 안내" title="오시는 길">
      <div className={styles.venue}>
        <p className={styles.venueName}>{venue.name}</p>
        <button
          type="button"
          className={styles.address}
          onClick={() => copyText(venue.address, '주소가 복사되었습니다')}
          aria-label={`${venue.address} 주소 복사`}
        >
          {venue.address}
          <Icon name="copy" size={15} />
        </button>
        <a className={styles.tel} href={`tel:${venue.tel}`}>
          전화 {venue.tel}
        </a>
      </div>

      {venue.routeMap && <RouteMap route={venue.routeMap} />}

      <div className={styles.how}>
        <div className={styles.group}>
          <h3>길 찾기 앱</h3>
          <p className={styles.hint}>원하시는 앱을 누르면 길안내가 시작됩니다</p>
          <div className={styles.apps}>
            {mapLinks(venue).map((m) => (
              <a key={m.key} href={m.href} target="_blank" rel="noreferrer">
                {m.label}
              </a>
            ))}
          </div>
        </div>
        {transport.map((t) => (
          <div key={t.title} className={styles.group}>
            <h3>{t.title}</h3>
            <ul>
              {t.lines.map((l) => (
                <li key={l.text} style={{ '--dot': lineColor(l.text) } as CSSProperties} data-dot={lineColor(l.text) ? '' : undefined}>
                  {l.text}
                  {l.sub && <span className={styles.sub}>{l.sub}</span>}
                </li>
              ))}
            </ul>
            {t.notes?.map((n) => (
              <p key={n} className={styles.note}>
                {n}
              </p>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
