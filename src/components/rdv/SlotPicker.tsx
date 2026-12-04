import type { SlotSelection } from '../../hooks/useSlotSelection'
import DayAccordion from './DayAccordion'

const SlotPicker = ({ slots }: { slots: SlotSelection }) => (
  <div className="flex flex-col gap-3">
    {slots.days.map((day, i) => (
      <DayAccordion
        key={day.date.toISOString()}
        day={day}
        first={i === 0}
        open={slots.openDay === i}
        selected={slots.selection?.day === i ? slots.selection.time : null}
        onToggle={() => slots.toggleDay(i)}
        onSelect={(time) => slots.select(i, time)}
      />
    ))}
  </div>
)

export default SlotPicker
