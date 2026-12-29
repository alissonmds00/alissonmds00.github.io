import type { BackendProject } from '../../types/project'
import { ApiRouteItem } from '../ApiRouteItem/ApiRouteItem'
import { ProjectLinks } from '../ProjectLinks/ProjectLinks'
import { TechnologyList } from '../TechnologyList/TechnologyList'
import { TextWithNote } from '../TextWithNote/TextWithNote'
import styles from './BackendProjectCard.module.css'

export function BackendProjectCard({ project }: { project: BackendProject }) {
  const { name, year, context, description, technologies, links, routes = [] } = project

  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <TextWithNote className={styles.meta} text={year} note={context} />
        <p className={styles.description}>{description}</p>
        <TechnologyList technologies={technologies} />
        <ProjectLinks className={styles.links} projectName={name} links={links} />
      </div>
      {routes.length > 0 ? (
        <div className={styles.panel}>
          <h4 className={styles.panelTitle}>Algumas rotas da API</h4>
          <ul className={styles.routes} translate="no">
            {routes.map((route) => (
              <ApiRouteItem key={route} route={route} />
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  )
}
