import { useEffect, useRef, useState } from 'react'

export type CopyStatus = 'idle' | 'copied' | 'failed'

const STATUS_DURATION = 4000

export function useCopyToClipboard() {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<number>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async (text: string) => {
    let result: CopyStatus = 'copied'
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      result = 'failed'
    }
    setStatus(result)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), STATUS_DURATION)
  }

  return { status, copy }
}
