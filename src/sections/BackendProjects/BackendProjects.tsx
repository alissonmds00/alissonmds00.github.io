import { BackendProjectCard } from '../../components/BackendProjectCard/BackendProjectCard'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { projects } from '../../data/projects'
import styles from './BackendProjects.module.css'

const backendProjects = projects.filter((project) => project.area === 'backend')

export function BackendProjects() {
  return (
    <section className={styles.section} id="projetos">
      <SectionHeading title="Projetos fullstack e backend">
        <p className={styles.intro}>
          APIs, regras de negócio e banco de dados. <a href="#projetos-frontend">Ir para os projetos frontend</a>
        </p>
      </SectionHeading>
      <ol className={styles.list}>
        {backendProjects.map((project) => (
          <li key={project.name} className={styles.item}>
            <BackendProjectCard project={project} />
          </li>
        ))}
      </ol>
    </section>
  )
}
