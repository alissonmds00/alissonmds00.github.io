import { ExperienceItem } from '../../components/ExperienceItem/ExperienceItem'
import { Reveal } from '../../components/Reveal/Reveal'
import { experiences } from '../../data/experiences'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <section className={styles.section} id="experiencia">
      <Reveal as="h2" className={styles.title}>
        Experiência
      </Reveal>
      <div className={styles.timeline}>
        <div className={styles.chain} aria-hidden="true" />
        <ol className={styles.list}>
          {experiences.map((experience) => (
            <ExperienceItem key={`${experience.company} ${experience.period}`} experience={experience} />
          ))}
        </ol>
      </div>
    </section>
  )
}
