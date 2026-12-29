import { ActionGroup } from '../../components/ActionGroup/ActionGroup'
import { Button } from '../../components/Button/Button'
import { Reveal } from '../../components/Reveal/Reveal'
import { ExternalTextLink } from '../../components/TextLink/ExternalTextLink'
import { profile } from '../../data/profile'
import { type CopyStatus, useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import styles from './Contact.module.css'

const statusMessages: Record<CopyStatus, string> = {
  idle: '',
  copied: 'E-mail copiado.',
  failed: 'Não foi possível copiar. Selecione o e-mail acima.',
}

export function Contact() {
  const { status, copy } = useCopyToClipboard()

  return (
    <section className={styles.contact} id="contato">
      <Reveal as="h2" className={styles.title}>
        Vamos conversar
      </Reveal>
      <p className={styles.email}>
        <a href={`mailto:${profile.email}`} translate="no">
          {profile.email}
        </a>
      </p>
      <ActionGroup>
        <Button onClick={() => copy(profile.email)}>Copiar e-mail</Button>
        <ExternalTextLink href={profile.linkedin} label="LinkedIn" />
        <ExternalTextLink href={profile.github} label="GitHub" />
        <span className={styles.status} role="status">
          {statusMessages[status]}
        </span>
      </ActionGroup>
    </section>
  )
}
