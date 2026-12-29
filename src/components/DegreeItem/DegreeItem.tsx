import type { Degree } from '../../types/education'
import styles from './DegreeItem.module.css'

export function DegreeItem({ degree }: { degree: Degree }) {
  return (
    <li>
      <h3 className={styles.course}>{degree.course}</h3>
      <p>{degree.institution}</p>
      <p className={styles.period}>{degree.period}</p>
    </li>
  )
}
