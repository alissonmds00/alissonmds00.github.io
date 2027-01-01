import styles from './ProjectCarousel.module.css'

interface CarouselButtonProps {
  direction: 'previous' | 'next'
  label: string
  isDisabled: boolean
  onClick: () => void
}

/** Usa aria-disabled, e não disabled, para o foco do teclado não se perder no último item. */
export function CarouselButton({ direction, label, isDisabled, onClick }: CarouselButtonProps) {
  return (
    <button className={styles.button} type="button" aria-label={label} aria-disabled={isDisabled} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={direction === 'previous' ? 'M20 12H5m6-7-7 7 7 7' : 'M4 12h15m-6-7 7 7-7 7'} />
      </svg>
    </button>
  )
}
