import type { ReactNode } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { classNames } from '../../utils/classNames'
import styles from './Reveal.module.css'

interface RevealProps {
  as?: 'div' | 'figure' | 'h2' | 'li'
  className?: string
  children: ReactNode
}

/** Bloco que sobe e aparece quando entra na tela. */
export function Reveal({ as: Tag = 'div', className, children }: RevealProps) {
  const { ref, isRevealed } = useRevealOnScroll()

  return (
    <Tag ref={ref} className={classNames(styles.reveal, isRevealed && styles.revealed, className)}>
      {children}
    </Tag>
  )
}
