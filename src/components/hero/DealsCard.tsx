import PerksBar from '../ui/PerksBar'
import DealsCarousel from './DealsCarousel'

const DealsCard = () => (
  <div className="mt-auto hidden rounded-xl bg-white p-5 text-left shadow-lg md:block">
    <p className="text-center text-[15px] font-bold tracking-wide text-slate-700">
      Profitez des meilleurs deals sur les box internet
    </p>
    <DealsCarousel variant="desktop" />
    <PerksBar className="mt-3 gap-3 pt-2 text-xs" />
  </div>
)

export const MobileDeals = () => (
  <div className="mx-4 mt-4 py-4 text-left md:hidden">
    <p className="text-center text-base font-bold tracking-wide text-slate-700">
      Profitez des meilleurs deals sur les box internet
    </p>
    <DealsCarousel variant="mobile" />
    <PerksBar className="mt-4 gap-4 pt-3 text-[13px]" />
  </div>
)

export default DealsCard
