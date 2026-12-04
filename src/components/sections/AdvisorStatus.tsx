import { useStartFunnel } from '../../context/funnelContext'
import { useAvailableExperts } from '../../hooks/useAvailableExperts'
import { serviceStatus } from '../../utils/serviceHours'
import { PhoneIcon } from '../ui/Icons'

const AdvisorStatus = () => {
  const { open, count } = useAvailableExperts()
  const start = useStartFunnel()

  return (
    <>
      <div className="flex items-center justify-center gap-2 rounded-lg bg-green-100 px-4 py-3 text-lg font-medium text-green-800 lg:text-[18px]">
        {open ? (
          <>
            <span className="h-3 w-3 rounded-full bg-green-600 animate-expert-blink" />
            {count === 1 ? '1 expert disponible' : `${count} experts sont disponibles`}
          </>
        ) : (
          <span>{serviceStatus()}</span>
        )}
      </div>
      <button
        type="button"
        onClick={start}
        className="mx-auto flex h-14 items-center justify-center gap-2.5 rounded-xl bg-secondaryMeta px-10 text-lg font-semibold text-white shadow-md transition hover:bg-secondaryMeta/80 active:scale-[.98] md:mx-0 md:-mt-1 lg:h-12"
      >
        <PhoneIcon className="h-5 w-5 flex-shrink-0 animate-phone-ring" />
        Rappel gratuit
      </button>
    </>
  )
}

export default AdvisorStatus
