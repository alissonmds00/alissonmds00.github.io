import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden'
import styles from './TextLink.module.css'

interface ExternalTextLinkProps {
  href: string
  label: string
  /** Complemento para o leitor de tela, quando o rótulo se repete na página: "de LostPets". */
  context?: string
}

/** Abre em nova aba e avisa isso ao leitor de tela. */
export function ExternalTextLink({ href, label, context }: ExternalTextLinkProps) {
  const notice = context ? ` ${context} (abre em nova aba)` : ' (abre em nova aba)'

  return (
    <a className={styles.link} href={href} target="_blank" rel="noopener">
      {label}
      <VisuallyHidden>{notice}</VisuallyHidden>
    </a>
  )
}
