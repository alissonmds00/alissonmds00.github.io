import type { FrontendProject } from '../../types/project'
import { ProjectLinks } from '../ProjectLinks/ProjectLinks'
import { ScreenshotFrame } from '../ScreenshotFrame/ScreenshotFrame'
import { TechnologyList } from '../TechnologyList/TechnologyList'
import { TextWithNote } from '../TextWithNote/TextWithNote'
import styles from './FrontendProjectCard.module.css'

export function FrontendProjectCard({ project }: { project: FrontendProject }) {
  const { name, year, context, description, technologies, links, image } = project

  return (
    <article>
      {image ? <ScreenshotFrame image={image} href={links[0]?.url} /> : null}
      <div className={styles.content}>
        <h3>{name}</h3>
        <TextWithNote className={styles.meta} text={year} note={context} />
        <p>{description}</p>
        <TechnologyList technologies={technologies} />
        <ProjectLinks projectName={name} links={links} />
      </div>
    </article>
  )
}
