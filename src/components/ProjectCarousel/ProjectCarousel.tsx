import { useCarousel } from '../../hooks/useCarousel'
import type { PreviewProject } from '../../types/project'
import { PreviewProjectCard } from '../PreviewProjectCard/PreviewProjectCard'
import { Reveal } from '../Reveal/Reveal'
import { CarouselButton } from './CarouselButton'
import styles from './ProjectCarousel.module.css'

interface ProjectCarouselProps {
  /** Nome do carrossel para o leitor de tela. */
  label: string
  projects: PreviewProject[]
}

/** Projetos com prévia, lado a lado. A rolagem é nativa; os botões são um atalho. */
export function ProjectCarousel({ label, projects }: ProjectCarouselProps) {
  const { listRef, currentIndex, hasPrevious, hasNext, showPrevious, showNext } = useCarousel(projects.length)

  return (
    <Reveal className={styles.carousel}>
      <ul ref={listRef} className={styles.list} aria-label={label}>
        {projects.map((project) => (
          <li key={project.name} className={styles.item}>
            <PreviewProjectCard project={project} />
          </li>
        ))}
      </ul>
      {hasPrevious || hasNext ? (
        <div className={styles.controls} role="group" aria-label={`Navegar em ${label}`}>
          <CarouselButton
            direction="previous"
            label="Projeto anterior"
            isDisabled={!hasPrevious}
            onClick={showPrevious}
          />
          <CarouselButton direction="next" label="Próximo projeto" isDisabled={!hasNext} onClick={showNext} />
          <span className={styles.position} aria-live="polite">
            {currentIndex + 1} de {projects.length}
          </span>
        </div>
      ) : null}
    </Reveal>
  )
}
