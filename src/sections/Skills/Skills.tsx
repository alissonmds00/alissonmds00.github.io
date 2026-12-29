import { Reveal } from '../../components/Reveal/Reveal'
import { SkillGroupRow } from '../../components/SkillGroupRow/SkillGroupRow'
import { skillGroups } from '../../data/skills'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <section className={styles.section} id="habilidades">
      <Reveal as="h2" className={styles.title}>
        Com o que trabalho
      </Reveal>
      <dl className={styles.list}>
        {skillGroups.map((group) => (
          <SkillGroupRow key={group.name} group={group} />
        ))}
      </dl>
    </section>
  )
}
