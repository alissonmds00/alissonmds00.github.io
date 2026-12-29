import type { ReactNode } from 'react'
import { Reveal } from '../Reveal/Reveal'
import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  title: string
  /** Parágrafo de apoio. */
  children: ReactNode
}

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <Reveal className={styles.heading}>
      <h2>{title}</h2>
      {children}
    </Reveal>
  )
}
