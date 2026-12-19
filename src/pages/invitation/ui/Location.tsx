import { mapLinks, RouteMap, weddingConfig } from '@/entities/wedding';
import { copyText } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './Location.module.css';

/** 5. 오시는 길: 선 약도 + 지도 앱 버튼 + 교통편 카드 */
export function Location() {
  const { venue, transport } = weddingConfig;
  const [place, ...rest] = venue.name.split(' ');
  const title = rest.length ? [place, rest.join(' ')] : [place];

  return (
    <Section eyebrow="오시는 길" title={title} sub={venue.address}>
      <p className={styles.tel}>
        <a href={`tel:${venue.tel}`}>예식장 {venue.tel}</a>
      </p>

      {venue.routeMap && <RouteMap route={venue.routeMap} className={styles.map} />}

      <div className={styles.buttons}>
        <button type="button" onClick={() => copyText(venue.address, '주소가 복사되었습니다')}>
          주소 복사
        </button>
        {mapLinks(venue).map((m) => (
          <a key={m.key} href={m.href} target="_blank" rel="noreferrer">
            {m.label}
          </a>
        ))}
      </div>

      <dl className={styles.how}>
        {transport.map((t) => {
          const [first, ...more] = t.lines;
          return (
            <div key={t.title}>
              <dt>{t.title}</dt>
              <dd>
                {first}
                {more.map((l) => (
                  <small key={l}>{l}</small>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
