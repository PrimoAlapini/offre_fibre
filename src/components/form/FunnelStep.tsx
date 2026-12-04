import { budgets } from '../../data/budgets'
import { equipments } from '../../data/equipments'
import type { FunnelData, StepId } from '../../hooks/useFunnel'
import ChoiceStep from './ChoiceStep'
import EmailStep from './EmailStep'
import FinalSteps from './FinalSteps'
import FunnelCard from './FunnelCard'
import OfferTypeStep from './OfferTypeStep'
import PostalCodeStep from './PostalCodeStep'
import ProviderStep from './ProviderStep'
import TimingStep from './TimingStep'
import UsageStep from './UsageStep'

type Props = {
  step: StepId
  data: FunnelData
  goTo: (step: StepId, values?: FunnelData) => void
  back: () => void
}

const FunnelStep = ({ step, data, goTo, back }: Props) => (
  <FunnelCard>
    {step === 'offerType' && <OfferTypeStep onNext={() => goTo('provider')} />}
    {step === 'provider' && (
      <ProviderStep
        onNext={(provider) => goTo(provider === 'aucun' ? 'budget' : 'equipment', { provider })}
        onBack={back}
      />
    )}
    {step === 'equipment' && (
      <ChoiceStep
        key="equipment"
        title="Quel est votre équipement actuel ?"
        choices={equipments}
        columns="grid-cols-3"
        onNext={() => goTo('budget')}
        onBack={back}
      />
    )}
    {step === 'budget' && (
      <ChoiceStep
        key="budget"
        title="Quel budget souhaitez-vous respecter ?"
        choices={budgets}
        columns="grid-cols-2"
        onNext={() => goTo('usage')}
        onBack={back}
      />
    )}
    {step === 'usage' && <UsageStep onNext={() => goTo('changeTiming')} onBack={back} />}
    {step === 'changeTiming' && <TimingStep onNext={() => goTo('address')} onBack={back} />}
    {step === 'address' && <PostalCodeStep onNext={() => goTo('email')} onBack={back} />}
    {step === 'email' && <EmailStep onNext={() => goTo('name')} onBack={back} />}
    <FinalSteps step={step} data={data} goTo={goTo} back={back} />
  </FunnelCard>
)

export default FunnelStep
