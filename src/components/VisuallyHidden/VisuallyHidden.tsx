import type { ReactNode } from 'react'
import styles from './VisuallyHidden.module.css'

/** Texto que só o leitor de tela anuncia. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className={styles.hidden}>{children}</span>
}
