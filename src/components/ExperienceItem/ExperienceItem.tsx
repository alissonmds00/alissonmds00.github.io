import type { Experience } from '../../types/experience'
import { ExperienceHighlight } from '../ExperienceHighlight/ExperienceHighlight'
import { Reveal } from '../Reveal/Reveal'
import { TextWithNote } from '../TextWithNote/TextWithNote'
import styles from './ExperienceItem.module.css'

export function ExperienceItem({ experience }: { experience: Experience }) {
  const { role, company, note, period, highlight, achievements } = experience

  return (
    <li className={styles.item}>
      <div>
        <h3 className={styles.role}>{role}</h3>
        <TextWithNote className={styles.company} text={company} note={note} />
        <p className={styles.period}>{period}</p>
      </div>
      <Reveal>
        {highlight ? <ExperienceHighlight highlight={highlight} /> : null}
        <ul className={styles.achievements}>
          {achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </Reveal>
    </li>
  )
}
