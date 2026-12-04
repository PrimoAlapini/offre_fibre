import type { FunnelData, StepId } from '../../hooks/useFunnel'
import RdvStep from '../rdv/RdvStep'
import ContactStep from './ContactStep'
import NameStep from './NameStep'

type Props = {
  step: StepId
  data: FunnelData
  goTo: (step: StepId, values?: FunnelData) => void
  back: () => void
}

const FinalSteps = ({ step, data, goTo, back }: Props) => (
  <>
    {step === 'name' && (
      <NameStep onNext={(firstname) => goTo('contact', { firstname })} onBack={back} />
    )}
    {step === 'contact' && (
      <ContactStep
        firstname={data.firstname}
        provider={data.provider}
        onNext={(phone) => goTo('rdv', { phone })}
        onBack={back}
      />
    )}
    {step === 'rdv' && (
      <RdvStep firstname={data.firstname} phone={data.phone} provider={data.provider} />
    )}
  </>
)

export default FinalSteps
