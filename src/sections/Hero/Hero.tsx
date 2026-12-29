import portrait900 from '../../assets/images/portrait-900.webp'
import portrait from '../../assets/images/portrait.webp'
import { ActionGroup } from '../../components/ActionGroup/ActionGroup'
import { ButtonLink } from '../../components/Button/ButtonLink'
import { TextLink } from '../../components/TextLink/TextLink'
import { usePointerParallax } from '../../hooks/usePointerParallax'
import styles from './Hero.module.css'

export function Hero() {
  const ref = usePointerParallax<HTMLElement>()

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.stage}>
        <h1 className={styles.name}>
          <span className={styles.line}>
            <span>Alisson</span>
          </span>{' '}
          <span className={styles.line}>
            <span>Matias</span>
          </span>
        </h1>
        <div className={styles.portrait}>
          <img
            src={portrait}
            srcSet={`${portrait900} 900w, ${portrait} 1574w`}
            sizes="(max-width: 800px) 130vw, 68vw"
            width={1574}
            height={1233}
            alt="Alisson Matias, de barba ruiva, camiseta preta e corrente prata"
            fetchPriority="high"
          />
        </div>
        <div className={styles.intro}>
          <p>Engenheiro de software. Trabalho com backend em Python e .NET, APIs REST e microsserviços.</p>
          <ActionGroup>
            <ButtonLink href="#projetos">Ver projetos</ButtonLink>
            <TextLink href="#contato">Falar comigo</TextLink>
          </ActionGroup>
        </div>
      </div>
    </section>
  )
}
