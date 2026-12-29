import { Fragment } from 'react'
import type { SkillGroup } from '../../types/skill'
import { Reveal } from '../Reveal/Reveal'
import styles from './SkillGroupRow.module.css'

export function SkillGroupRow({ group }: { group: SkillGroup }) {
  return (
    <Reveal className={styles.row}>
      <dt className={styles.name}>{group.name}</dt>
      <dd className={styles.skills} translate="no">
        {/* O espaço separa os nomes no leitor de tela e ao copiar o texto. */}
        {group.skills.map((skill) => (
          <Fragment key={skill}>
            <span>{skill}</span>{' '}
          </Fragment>
        ))}
      </dd>
    </Reveal>
  )
}
