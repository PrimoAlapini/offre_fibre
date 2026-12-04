import type { ReactNode } from 'react'

const FunnelCard = ({ children }: { children: ReactNode }) => (
  <main className="flex flex-1 items-start justify-center px-4 pb-10 md:px-6 md:pt-12">
    <div className="mt-8 w-full max-w-[550px] rounded-2xl bg-white p-6 shadow-lg md:mt-0 md:max-w-[650px] md:p-8">
      {children}
    </div>
  </main>
)

export default FunnelCard
