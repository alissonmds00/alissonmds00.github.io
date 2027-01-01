import { navigationItems } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSectionReachedTop } from '../../hooks/useSectionReachedTop'
import { classNames } from '../../utils/classNames'
import { Logo } from '../Logo/Logo'
import { NavigationDropdown } from './NavigationDropdown'
import styles from './Header.module.css'

const observedSectionIds = navigationItems.flatMap((item) =>
  'links' in item ? item.links.map((link) => link.sectionId) : item.sectionId,
)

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
        {navigationItems.map((item) => {
          if ('links' in item) {
            return <NavigationDropdown key={item.label} group={item} activeSectionId={activeSectionId} />
          }
          const { label, sectionId } = item
          const isCurrent = sectionId === activeSectionId

          return (
            <a
              key={sectionId}
              className={classNames(styles.item, isCurrent && styles.current)}
              href={`#${sectionId}`}
              aria-current={isCurrent ? 'true' : undefined}
            >
              {label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
