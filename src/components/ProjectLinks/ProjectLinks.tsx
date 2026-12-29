import type { ProjectLink } from '../../types/project'
import { classNames } from '../../utils/classNames'
import { ExternalTextLink } from '../TextLink/ExternalTextLink'
import styles from './ProjectLinks.module.css'

interface ProjectLinksProps {
  projectName: string
  links: ProjectLink[]
  className?: string
}

export function ProjectLinks({ projectName, links, className }: ProjectLinksProps) {
  if (links.length === 0) return null

  return (
    <ul className={classNames(styles.list, className)}>
      {links.map(({ label, url }) => (
        <li key={url}>
          <ExternalTextLink href={url} label={label} context={`de ${projectName}`} />
        </li>
      ))}
    </ul>
  )
}
