import { useEffect, useState } from 'react'
import { isServiceOpen, randomBetween } from '../utils/serviceHours'

const MIN = 1
const MAX = 11

export const useAvailableExperts = () => {
  const [open, setOpen] = useState(isServiceOpen)
  const [count, setCount] = useState(() => (open ? randomBetween(MIN, MAX) : 0))

  useEffect(() => {
    if (!open) return
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      timer = setTimeout(() => {
        setCount((prev) => {
          let next = randomBetween(MIN, MAX)
          while (next === prev) next = randomBetween(MIN, MAX)
          return next
        })
        schedule()
      }, randomBetween(20000, 90000))
    }
    schedule()
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => {
    const id = setInterval(() => {
      const isOpen = isServiceOpen()
      setOpen(isOpen)
      if (!isOpen) setCount(0)
    }, 60000)
    return () => clearInterval(id)
  }, [])

  return { open, count }
}
