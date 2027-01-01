import { useDismissibleDetails } from '../../hooks/useDismissibleDetails'
import type { NavigationGroup } from '../../types/navigation'
import { classNames } from '../../utils/classNames'
import styles from './Header.module.css'

interface NavigationDropdownProps {
  group: NavigationGroup
  activeSectionId: string | null
}

/** Usa <details>, que abre e fecha mesmo sem JavaScript. */
export function NavigationDropdown({ group, activeSectionId }: NavigationDropdownProps) {
  const { ref, close } = useDismissibleDetails()
  const isCurrent = group.links.some(({ sectionId }) => sectionId === activeSectionId)

  return (
    <details ref={ref} className={styles.dropdown}>
      <summary className={classNames(styles.item, isCurrent && styles.current)}>
        {group.label}
        <svg className={styles.chevron} viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </summary>
      <ul className={styles.panel}>
        {group.links.map(({ label, sectionId }) => (
          <li key={sectionId}>
            <a
              href={`#${sectionId}`}
              aria-current={sectionId === activeSectionId ? 'true' : undefined}
              onClick={close}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
