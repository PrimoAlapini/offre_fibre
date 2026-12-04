import { asset } from '../../utils/asset'

type Props = { progress?: number }

const Header = ({ progress }: Props) => (
  <header className="bg-white">
    <div className="flex items-center justify-between px-5 py-3 md:px-8">
      <div className="flex items-center gap-2.5">
        <img src={asset('/fibre.svg')} alt="Fibre Promo" className="h-8 w-auto" />
        <span className="hidden text-sm font-medium tracking-wide text-primaryMeta/80 sm:inline">
          Offres fibre, forfait mobile et streaming
        </span>
      </div>
      {progress !== undefined && (
        <span className="rounded-full bg-secondaryMeta/10 px-3 py-1 text-xs font-bold tabular-nums text-secondaryMeta">
          {progress} %
        </span>
      )}
    </div>
    {progress !== undefined && (
      <div className="h-[3px] w-full bg-gray-200">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-secondaryMeta transition-[width] duration-500"
        />
      </div>
    )}
  </header>
)

export default Header
