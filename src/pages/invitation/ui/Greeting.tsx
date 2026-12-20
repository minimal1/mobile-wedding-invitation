import { fullName, parentName, weddingConfig, type Person } from '@/entities/wedding';
import { Section } from '@/shared/ui';
import styles from './Greeting.module.css';

function ParentsRow({ person, side }: { person: Person; side: 'groom' | 'bride' }) {
  return (
    <p className={styles.row} data-side={side}>
      <span className={styles.parentNames}>
        {parentName(person.father)} · {parentName(person.mother)}
        <span className={styles.relation}>의 {person.relation}</span>
      </span>
      <b>{person.firstName}</b>
    </p>
  );
}

/** 2. 인사말 + 혼주 */
export function Greeting() {
  const { greetingTitle, greetingSub, greeting, groom, bride } = weddingConfig;
  return (
    <Section title={greetingTitle} sub={greetingSub}>
      <div className={styles.body}>
        {greeting.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className={styles.parents} aria-label={`${fullName(groom)}, ${fullName(bride)} 혼주 소개`}>
        <ParentsRow person={groom} side="groom" />
        <ParentsRow person={bride} side="bride" />
      </div>
    </Section>
  );
}
