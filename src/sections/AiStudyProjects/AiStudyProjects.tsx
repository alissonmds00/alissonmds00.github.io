import { ProjectCarousel } from '../../components/ProjectCarousel/ProjectCarousel'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { projects } from '../../data/projects'
import styles from './AiStudyProjects.module.css'

const aiStudyProjects = projects.filter((project) => project.area === 'ai-study')

export function AiStudyProjects() {
  return (
    <section className={styles.section} id="projetos-ia">
      <SectionHeading title="IA aplicada aos estudos">
        <p>Ferramentas que crio com apoio de IA para estudar arquitetura de software.</p>
      </SectionHeading>
      <ProjectCarousel label="IA aplicada aos estudos" projects={aiStudyProjects} />
    </section>
  )
}
