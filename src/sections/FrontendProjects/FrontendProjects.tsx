import { ProjectCarousel } from '../../components/ProjectCarousel/ProjectCarousel'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { projects } from '../../data/projects'
import styles from './FrontendProjects.module.css'

const frontendProjects = projects.filter((project) => project.area === 'frontend')

export function FrontendProjects() {
  return (
    <section className={styles.section} id="projetos-frontend">
      <SectionHeading title="Projetos frontend">
        <p>Interfaces feitas a partir de protótipos, desafios e cursos.</p>
      </SectionHeading>
      <ProjectCarousel label="Projetos frontend" projects={frontendProjects} />
    </section>
  )
}
