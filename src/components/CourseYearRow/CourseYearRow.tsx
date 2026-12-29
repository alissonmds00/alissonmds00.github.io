import type { CourseYear } from '../../types/education'
import styles from './CourseYearRow.module.css'

export function CourseYearRow({ courseYear }: { courseYear: CourseYear }) {
  return (
    <div className={styles.row}>
      <dt className={styles.year}>{courseYear.year}</dt>
      {courseYear.courses.map((course) => (
        <dd key={course} className={styles.course}>
          {course}
        </dd>
      ))}
    </div>
  )
}
