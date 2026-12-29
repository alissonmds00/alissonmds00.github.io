import { useEffect, useState } from 'react'

/** Id da seção que cruza o meio da tela, ou null quando nenhuma das observadas cruza. */
export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const visibleIds = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) visibleIds.add(target.id)
          else visibleIds.delete(target.id)
        }
        setActiveId(sectionIds.findLast((id) => visibleIds.has(id)) ?? null)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of sectionIds) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
