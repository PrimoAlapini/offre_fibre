import { createContext, useContext } from 'react'

export const FunnelContext = createContext<() => void>(() => {})

export const useStartFunnel = () => useContext(FunnelContext)
