import type { ReactNode } from 'react'
import styles from './TextLink.module.css'

interface TextLinkProps {
  href: string
  children: ReactNode
}

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <a className={styles.link} href={href}>
      {children}
    </a>
  )
}
