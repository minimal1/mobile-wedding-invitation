import { mapEmbedUrl, mapLinks, weddingConfig } from '@/entities/wedding';
import { copyText } from '@/shared/lib';
import { Section } from '@/shared/ui';
import styles from './Location.module.css';

/** 5. 오시는 길: 지도 + 지도앱 버튼 + 교통편 */
export function Location() {
  const { venue, transport } = weddingConfig;
  return (
    <Section eng="Location" title="오시는 길" tone="primary">
      <h3 className={styles.name}>
        {venue.name}
        <small>{venue.hall}</small>
      </h3>
      <p className={styles.address}>
        {venue.address}
        <a href={`tel:${venue.tel}`}>Tel. {venue.tel}</a>
      </p>

      <div className={styles.map}>
        <iframe title={`${venue.name} 지도`} src={mapEmbedUrl(venue)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>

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

      <dl className={styles.transport}>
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
  );
}
