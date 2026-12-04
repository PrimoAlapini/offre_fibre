import BackButton from '../ui/BackButton'
import Button from '../ui/Button'

type Props = {
  onBack: () => void
  onNext?: () => void
  disabled?: boolean
  className?: string
  label?: string
  submit?: boolean
}

const StepActions = ({ onBack, onNext, disabled, className = '', label = 'Suivant', submit }: Props) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <BackButton onClick={onBack} />
    <Button
      type={submit ? 'submit' : 'button'}
      disabled={disabled}
      onClick={onNext}
      className="flex-1 text-lg text-white md:text-base"
    >
      {label}
    </Button>
  </div>
)

export default StepActions
