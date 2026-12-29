import type { Highlight } from '../../types/experience'
import styles from './ExperienceHighlight.module.css'

export function ExperienceHighlight({ highlight }: { highlight: Highlight }) {
  const { prefix, value, description } = highlight

  return (
    <p className={styles.highlight}>
      <span>{prefix}</span> <strong>{value}</strong> <span>{description}</span>
    </p>
  )
}
