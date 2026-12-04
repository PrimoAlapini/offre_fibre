import { useState } from 'react'
import { useSlotSelection } from '../../hooks/useSlotSelection'
import type { Appointment } from './CallInfo'
import ConfirmButton from './ConfirmButton'
import NextSteps from './NextSteps'
import OperatorPicker from './OperatorPicker'
import RdvChoice from './RdvChoice'
import Recommended from './Recommended'
import SlotPicker from './SlotPicker'

type Props = { firstname?: string; phone?: string; provider?: string }

const RdvStep = ({ firstname, phone, provider }: Props) => {
  const [confirmed, setConfirmed] = useState(false)
  const [scheduling, setScheduling] = useState(false)
  const [appointment, setAppointment] = useState<Appointment>(null)
  const slots = useSlotSelection()

  const confirm = () => {
    if (!slots.chosen) return
    setAppointment(slots.chosen)
    setConfirmed(true)
  }

  return (
    <div className="flex flex-col gap-y-6 text-left">
      {!confirmed && (
        <>
          <RdvChoice
            firstname={firstname}
            onAvailable={() => setConfirmed(true)}
            onSchedule={() => setScheduling(true)}
          />
          {scheduling && <SlotPicker slots={slots} />}
          <OperatorPicker provider={provider} />
          {scheduling && <ConfirmButton disabled={!slots.chosen} onClick={confirm} />}
        </>
      )}
      <NextSteps phone={phone} appointment={appointment} />
      <Recommended />
    </div>
  )
}

export default RdvStep
