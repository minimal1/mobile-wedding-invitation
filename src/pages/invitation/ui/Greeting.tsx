import { fullName, parentName, weddingConfig, type Person, type Poem } from '@/entities/wedding';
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
/** '' 를 연 구분으로 보고 연마다 묶습니다. 앞뒤나 연달아 들어간 '' 는 무시합니다 */
export function splitStanzas(lines: string[]): string[][] {
  const stanzas: string[][] = [[]];
  for (const line of lines) {
    if (line.trim() === '') {
      if (stanzas[stanzas.length - 1].length > 0) stanzas.push([]);
    } else {
      stanzas[stanzas.length - 1].push(line);
    }
  }
  return stanzas.filter((s) => s.length > 0);
}

/** 인사말 위에 싣는 시 한 대목. 구절이 없으면 그리지 않습니다 */
export function PoemBlock({ poem }: { poem: Poem }) {
  const stanzas = splitStanzas(poem.lines);
  if (stanzas.length === 0) return null;
  return (
    <figure className={styles.poem}>
      <blockquote className={styles.verse}>
        {stanzas.map((stanza, i) => (
          <p key={i}>
            {stanza.map((line, j) => (
              <span key={j}>
                {j > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
        ))}
      </blockquote>
      {poem.author && (
        <figcaption className={styles.credit}>
          {poem.title ? `${poem.author}, 「${poem.title}」 중에서` : poem.author}
        </figcaption>
      )}
    </figure>
  );
}

export function Greeting() {
  const { greetingTitle, greetingSub, greeting, poem, groom, bride } = weddingConfig;
  return (
    <Section label="모시는 글" title="소중한 분들을 초대합니다">
      <PoemBlock poem={poem} />
      <div className={styles.body}>
        {greetingTitle.length + greetingSub.length > 0 && (
          <p className={styles.lead}>
            {greetingTitle.join(' ')}
            {greetingTitle.length > 0 && greetingSub.length > 0 && <br />}
            {greetingSub.join(' ')}
          </p>
        )}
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
