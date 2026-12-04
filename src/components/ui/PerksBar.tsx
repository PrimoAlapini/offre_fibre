import { Fragment } from 'react'
import { perks } from '../../data/partners'

type Props = { className: string }

const PerksBar = ({ className }: Props) => (
  <div
    className={`flex items-center justify-center border-t border-gray-300 text-primaryMeta ${className}`}
  >
    {perks.map((perk, i) => (
      <Fragment key={perk}>
        {i > 0 && <span className="text-gray-400">/</span>}
        <span className="font-bold">{perk}</span>
      </Fragment>
    ))}
  </div>
)

export default PerksBar
