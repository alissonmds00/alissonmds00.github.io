import { navigationItems } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSectionReachedTop } from '../../hooks/useSectionReachedTop'
import { classNames } from '../../utils/classNames'
import { Logo } from '../Logo/Logo'
import styles from './Header.module.css'

const observedSectionIds = navigationItems.flatMap((item) => item.sectionIds)

export function Header() {
  // O cabeçalho ganha fundo quando a seção "sobre" chega até ele.
  const isSolid = useSectionReachedTop('sobre', 80)
  const activeSectionId = useActiveSection(observedSectionIds)

  return (
    <header className={classNames(styles.header, isSolid && styles.solid)}>
      <a className={styles.logo} href="#inicio" aria-label="Alisson Matias, voltar ao início">
        <Logo />
      </a>
      <nav className={styles.menu} aria-label="Seções">
        {navigationItems.map(({ label, sectionIds }) => {
          const isCurrent = activeSectionId !== null && sectionIds.includes(activeSectionId)

          return (
            <a key={label} href={`#${sectionIds[0]}`} aria-current={isCurrent ? 'true' : undefined}>
              {label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
