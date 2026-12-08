import { fullName, parentName, weddingConfig, type Person } from '@/entities/wedding';
import { Section } from '@/shared/ui';
import styles from './Greeting.module.css';

function ParentsRow({ person, role }: { person: Person; role: string }) {
  return (
    <p className={styles.row}>
      <span>
        {parentName(person.father)} · {parentName(person.mother)}
      </span>
      <span className={styles.relation}>의 {person.relation}</span>
      <b className={styles.child}>
        <small>{role}</small> {person.firstName}
      </b>
    </p>
  );
}

/** 2. 인사말 + 혼주 소개 */
export function Greeting() {
  const { greeting, groom, bride } = weddingConfig;
  return (
    <Section eng="Invitation" title="소중한 분들을 초대합니다">
      <div className={styles.poem}>
        {greeting.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className={styles.divider} />
      <div className={styles.parents} aria-label={`${fullName(groom)}, ${fullName(bride)} 혼주 소개`}>
        <ParentsRow person={groom} role="신랑" />
        <ParentsRow person={bride} role="신부" />
      </div>
    </Section>
  );
}
