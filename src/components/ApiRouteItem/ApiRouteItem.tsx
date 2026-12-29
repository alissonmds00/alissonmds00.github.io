import { Fragment } from 'react'
import type { ApiRoute } from '../../types/project'
import styles from './ApiRouteItem.module.css'

const BEFORE_SLASH = /(?!^)(?=\/)/

export function ApiRouteItem({ route }: { route: ApiRoute }) {
  const [method, path] = route.split(' ')

  return (
    <li className={styles.route}>
      <span className={styles.method}>{method}</span>{' '}
      <span>
        {/* O <wbr> deixa a linha quebrar antes de cada barra, e não no meio de uma palavra. */}
        {path.split(BEFORE_SLASH).map((segment, index) => (
          <Fragment key={index}>
            {index > 0 ? <wbr /> : null}
            {segment}
          </Fragment>
        ))}
      </span>
    </li>
  )
}
