import { useState } from 'react'

export type StepId =
  | 'offerType'
  | 'provider'
  | 'equipment'
  | 'budget'
  | 'usage'
  | 'changeTiming'
  | 'address'
  | 'email'
  | 'name'
  | 'contact'
  | 'rdv'

export type FunnelData = { provider?: string; firstname?: string; phone?: string }

export const TOTAL_STEPS = 10

const scrollTop = (smooth = false) => window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })

export const useFunnel = () => {
  const [history, setHistory] = useState<StepId[]>(['offerType'])
  const [fullScreen, setFullScreen] = useState(false)
  const [data, setData] = useState<FunnelData>({})

  const goTo = (step: StepId, values: FunnelData = {}) => {
    setData((prev) => ({ ...prev, ...values }))
    setHistory((prev) => [...prev, step])
    scrollTop()
  }

  const back = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
    scrollTop()
  }

  const start = () => {
    setFullScreen(true)
    scrollTop(true)
  }

  const current = history[history.length - 1]
  const progress =
    current === 'rdv'
      ? undefined
      : Math.min(100, Math.round((history.length / TOTAL_STEPS) * 100))
  const isLanding = current === 'offerType' && !fullScreen

  return { current, progress, isLanding, data, goTo, back, start }
}
