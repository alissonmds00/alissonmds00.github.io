import styles from './TechnologyList.module.css'

export function TechnologyList({ technologies }: { technologies: string[] }) {
  if (technologies.length === 0) return null

  return (
    <ul className={styles.list} aria-label="Tecnologias" translate="no">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  )
}
