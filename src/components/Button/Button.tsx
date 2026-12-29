import type { ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'

type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'type'>

export function Button(props: ButtonProps) {
  return <button {...props} className={styles.button} type="button" />
}
