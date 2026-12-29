import type { ReactNode } from 'react'
import styles from './Button.module.css'

interface ButtonLinkProps {
  href: string
  children: ReactNode
}

/** Link com aparência de botão. */
export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <a className={styles.button} href={href}>
      {children}
    </a>
  )
}
