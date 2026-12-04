import { partners } from '../../data/partners'
import { useStartFunnel } from '../../context/funnelContext'
import { ChevronIcon } from '../ui/Icons'

type Props = { variant: 'desktop' | 'mobile' }

type ArrowProps = { direction: 'left' | 'right'; size: string; onClick: () => void }

const Arrow = ({ direction, size, onClick }: ArrowProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Voir les offres"
    className={`flex ${size} shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-200`}
  >
    <ChevronIcon direction={direction} />
  </button>
)

const Placeholder = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex h-11 shrink-0 flex-1 items-center justify-center rounded-lg border border-gray-300 bg-[#e8edf3]"
  >
    <span className="h-2 w-3/5 rounded-full bg-[#d3dce6]" />
  </button>
)

const DealsCarousel = ({ variant }: Props) => {
  const start = useStartFunnel()
  const desktop = variant === 'desktop'
  const arrowSize = desktop ? 'h-16 w-9' : 'h-12 w-7'
  const tile = desktop ? 'h-14 flex-1' : 'h-12 w-20'

  return (
    <div className={`flex items-center ${desktop ? 'mt-2 gap-2' : 'mt-4 gap-1.5'}`}>
      <Arrow direction="left" size={arrowSize} onClick={start} />
      <div className={`flex flex-1 items-center overflow-x-auto ${desktop ? 'gap-2' : 'gap-1.5'}`}>
        {desktop && <Placeholder onClick={start} />}
        {partners.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={start}
            className={`flex ${tile} shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-slate-100 px-2`}
          >
            <img
              src={p.logo}
              alt={p.name}
              className={`${desktop ? 'max-h-8' : 'max-h-6'} max-w-full object-contain`}
            />
          </button>
        ))}
        <span
          className={`shrink-0 whitespace-nowrap font-semibold text-slate-500 ${desktop ? 'text-xs' : 'text-sm'}`}
        >
          + d'autres
        </span>
        {desktop && <Placeholder onClick={start} />}
      </div>
      <Arrow direction="right" size={arrowSize} onClick={start} />
    </div>
  )
}

export default DealsCarousel
