import { useEffect, useState } from 'react'

/** Diz se o começo da seção já chegou a `offset` pixels do topo da tela. */
export function useSectionReachedTop(sectionId: string, offset: number) {
  const [hasReached, setHasReached] = useState(false)

  useEffect(() => {
    const section = document.getElementById(sectionId)
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries.at(-1)
        if (latest) setHasReached(latest.boundingClientRect.top <= offset)
      },
      { rootMargin: `-${offset}px 0px 0px 0px`, threshold: [0, 0.01] },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionId, offset])

  return hasReached
}
