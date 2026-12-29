import { CourseYearRow } from '../../components/CourseYearRow/CourseYearRow'
import { DegreeItem } from '../../components/DegreeItem/DegreeItem'
import { Reveal } from '../../components/Reveal/Reveal'
import { courseYears, degrees, languages } from '../../data/education'
import styles from './Education.module.css'

export function Education() {
  return (
    <section className={styles.section} id="formacao">
      <Reveal>
        <h2 className={styles.title}>Formação</h2>
        <ul className={styles.list}>
          {degrees.map((degree) => (
            <DegreeItem key={degree.course} degree={degree} />
          ))}
        </ul>
        <h2 className={styles.languagesTitle}>Idiomas</h2>
        <ul>
          {languages.map(({ name, level }) => (
            <li key={name}>
              <strong>{name}</strong>, {level}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <h2 className={styles.title}>Cursos e leituras</h2>
        <dl className={styles.list}>
          {courseYears.map((courseYear) => (
            <CourseYearRow key={courseYear.year} courseYear={courseYear} />
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
