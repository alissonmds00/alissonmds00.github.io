import type { ReactNode } from 'react'
import styles from './ActionGroup.module.css'

/** Botões e links lado a lado. */
export function ActionGroup({ children }: { children: ReactNode }) {
  return <div className={styles.group}>{children}</div>
}
