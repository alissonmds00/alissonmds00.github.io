import { useCallback, useEffect, useRef, useState } from 'react'

/** Folga para posições de rolagem fracionadas. */
const TOLERANCE = 2

interface CarouselState {
  /** Índice do item em destaque. No fim da rolagem, é o último. */
  currentIndex: number
  hasPrevious: boolean
  hasNext: boolean
}

/** Distância de cada item até o primeiro, que é também a rolagem que o coloca em destaque. */
function getItemOffsets(list: HTMLElement) {
  const items = Array.from(list.children) as HTMLElement[]
  return items.map((item) => item.offsetLeft - items[0].offsetLeft)
}

function readState(list: HTMLElement): CarouselState {
  const { scrollLeft, scrollWidth, clientWidth } = list
  const offsets = getItemOffsets(list)
  const hasPrevious = scrollLeft > TOLERANCE
  const hasNext = scrollLeft < scrollWidth - clientWidth - TOLERANCE
  const distances = offsets.map((offset) => Math.abs(offset - scrollLeft))
  const nearestIndex = distances.indexOf(Math.min(...distances))

  return { currentIndex: hasPrevious && !hasNext ? offsets.length - 1 : nearestIndex, hasPrevious, hasNext }
}

/** Controla uma lista com rolagem horizontal. A lista precisa ser o offsetParent dos itens. */
export function useCarousel(itemCount: number) {
  const listRef = useRef<HTMLUListElement>(null)
  const [state, setState] = useState<CarouselState>({
    currentIndex: 0,
    hasPrevious: false,
    hasNext: itemCount > 1,
  })

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const update = () => {
      const next = readState(list)
      setState((current) =>
        current.currentIndex === next.currentIndex &&
        current.hasPrevious === next.hasPrevious &&
        current.hasNext === next.hasNext
          ? current
          : next,
      )
    }
    const observer = new ResizeObserver(update)
    observer.observe(list)
    list.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', update)
    }
  }, [itemCount])

  const showPrevious = useCallback(() => {
    const list = listRef.current
    if (!list) return
    const left = getItemOffsets(list).findLast((offset) => offset < list.scrollLeft - TOLERANCE)
    if (left !== undefined) list.scrollTo({ left })
  }, [])

  const showNext = useCallback(() => {
    const list = listRef.current
    if (!list) return
    const left = getItemOffsets(list).find((offset) => offset > list.scrollLeft + TOLERANCE)
    if (left !== undefined) list.scrollTo({ left })
  }, [])

  return { listRef, ...state, showPrevious, showNext }
}
