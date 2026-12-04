import { CalendarIcon } from '../ui/RdvIcons'

type Props = { disabled: boolean; onClick: () => void }

const ConfirmButton = ({ disabled, onClick }: Props) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`flex w-full items-center justify-center gap-2.5 rounded-lg border py-3 text-lg font-semibold transition ${
      disabled
        ? 'cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400'
        : 'border-gray-300 bg-white text-primaryMeta shadow-sm hover:border-brand-500'
    }`}
  >
    <CalendarIcon className="h-5 w-5" />
    Confirmer mon rendez-vous
  </button>
)

export default ConfirmButton
