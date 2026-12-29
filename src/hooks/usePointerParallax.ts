import { useEffect, useRef } from 'react'

/**
 * Guarda a posição do ponteiro, de -0,5 a 0,5, nas variáveis --pointer-x e --pointer-y
 * do elemento. Escreve direto no estilo para não renderizar de novo a cada movimento.
 */
export function usePointerParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0

    const setPosition = (x: string, y: string) => {
      element.style.setProperty('--pointer-x', x)
      element.style.setProperty('--pointer-y', y)
    }
    const handleMove = ({ clientX, clientY }: PointerEvent) => {
      if (reducedMotion.matches || !finePointer.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setPosition((clientX / innerWidth - 0.5).toFixed(3), (clientY / innerHeight - 0.5).toFixed(3))
      })
    }
    const handleLeave = () => {
      cancelAnimationFrame(frame)
      setPosition('0', '0')
    }

    element.addEventListener('pointermove', handleMove, { passive: true })
    element.addEventListener('pointerleave', handleLeave)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', handleMove)
      element.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return ref
}
