import { fullName, parentName, weddingConfig, type Person } from '@/entities/wedding';
import { Section } from '@/shared/ui';
import styles from './Greeting.module.css';

function ParentsRow({ person }: { person: Person }) {
  return (
    <p className={styles.row}>
      <b>{parentName(person.father)}</b>
      <span className={styles.dot}>·</span>
      <b>{parentName(person.mother)}</b>
      <span className={styles.relation}>의 {person.relation}</span>
      <b className={styles.child}>{person.firstName}</b>
    </p>
  );
}

/** 2. 인사말 + 혼주 */
export function Greeting() {
  const { greetingTitle, greetingSub, greeting, groom, bride } = weddingConfig;
  return (
    <Section en="INVITATION" title="소중한 분들을 초대합니다">
      <div className={styles.body}>
        <p className={styles.lead}>
          {greetingTitle.join(' ')}
          <br />
          {greetingSub.join(' ')}
        </p>
        {greeting.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <hr className={styles.rule} />
      <div className={styles.parents} aria-label={`${fullName(groom)}, ${fullName(bride)} 혼주 소개`}>
        <ParentsRow person={groom} />
        <ParentsRow person={bride} />
      </div>
    </Section>
  );
}
