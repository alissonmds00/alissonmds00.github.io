import { useCallback, useState } from 'react'

const REVEAL_MARGIN = '0px 0px -12% 0px'

/** Avisa uma única vez, quando o elemento entra na tela. */
export function useRevealOnScroll() {
  const [isRevealed, setIsRevealed] = useState(false)

  const ref = useCallback((element: HTMLElement | null) => {
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setIsRevealed(true)
        observer.disconnect()
      },
      { rootMargin: REVEAL_MARGIN },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { ref, isRevealed }
}
