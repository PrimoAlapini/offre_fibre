import { PhoneIcon } from '../ui/Icons'
import { CalendarIcon } from '../ui/RdvIcons'

type Props = { firstname?: string; onAvailable: () => void; onSchedule: () => void }

const RdvChoice = ({ firstname, onAvailable, onSchedule }: Props) => (
  <>
    <div className="flex flex-col gap-1.5">
      <h3 className="text-center font-[roboto] text-xl lg:text-[22px]">
        Bonne nouvelle{firstname ? ` ${firstname}` : ''} 🎉
      </h3>
      <p className="text-center text-sm text-gray-600">
        Pas disponible maintenant ? Choisissez votre créneau, on vous rappelle à l'heure pile !
      </p>
    </div>
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:items-center">
      <button
        type="button"
        onClick={onAvailable}
        className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-secondaryMeta py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-secondaryMeta/90"
      >
        <PhoneIcon className="h-5 w-5 flex-shrink-0 animate-phone-ring" />
        Je suis disponible
      </button>
      <button
        type="button"
        onClick={onSchedule}
        className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-gray-300 bg-white py-3 text-lg font-semibold text-primaryMeta shadow-sm transition hover:border-brand-500"
      >
        <CalendarIcon className="h-5 w-5" />
        Prendre un RDV
      </button>
    </div>
  </>
)

export default RdvChoice
