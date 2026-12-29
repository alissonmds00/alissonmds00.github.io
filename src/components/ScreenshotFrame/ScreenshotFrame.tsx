import type { ProjectImage } from '../../types/project'
import { classNames } from '../../utils/classNames'
import { getProjectImageUrl } from '../../utils/getProjectImageUrl'
import styles from './ScreenshotFrame.module.css'

interface ScreenshotFrameProps {
  image: ProjectImage
  /** Destino do clique. Sem ele, a moldura não é um link. */
  href?: string
}

export function ScreenshotFrame({ image, href }: ScreenshotFrameProps) {
  const { file, width, height, alt } = image
  const className = classNames(styles.frame, height > width && styles.long)
  const screenshot = (
    <img src={getProjectImageUrl(file)} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
  )

  if (!href) return <div className={className}>{screenshot}</div>

  // Repete para o mouse o primeiro link do cartão, então fica fora do teclado e do leitor de tela.
  return (
    <a className={className} href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
      {screenshot}
    </a>
  )
}
