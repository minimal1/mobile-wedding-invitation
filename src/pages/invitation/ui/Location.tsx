import type { CSSProperties } from 'react';
import { mapEmbedUrl, mapLinks, weddingConfig } from '@/entities/wedding';
import { copyText } from '@/shared/lib';
import { Icon, Section } from '@/shared/ui';
import styles from './Location.module.css';

/** 노선 색 점: 지하철·버스 노선은 실제 노선 색으로, 나머지는 회색 */
const LINE_COLORS: [RegExp, string][] = [
  [/^1호선/, '#0052a4'],
  [/^6호선/, '#cd7c2f'],
  [/^간선/, '#3d5bab'],
  [/^지선/, '#53b332'],
];
const lineColor = (text: string) => LINE_COLORS.find(([re]) => re.test(text))?.[1];

/**
 * 5. 오시는 길: 예식장 이름·주소(누르면 복사)·전화 → 움직일 수 있는 지도 → 지도 앱 버튼 한 줄
 * → 교통편을 접고 펼치는 상자로 (처음엔 모두 펼친 채)
 */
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

      <div className={styles.mapCard}>
        <iframe
          className={styles.map}
          src={mapEmbedUrl(venue)}
          title={`${venue.name} 지도`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <nav className={styles.apps} aria-label="길 찾기 앱">
        {mapLinks(venue).map((m) => (
          <a key={m.key} href={m.href} target="_blank" rel="noreferrer">
            {m.label}
          </a>
        ))}
      </nav>

      <div className={styles.how}>
        {transport.map((t) => (
          <details key={t.title} className={styles.group} open>
            <summary>
              {t.title}
              <Icon name="chevron" size={20} />
            </summary>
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
          </details>
        ))}
      </div>
    </Section>
  );
}
