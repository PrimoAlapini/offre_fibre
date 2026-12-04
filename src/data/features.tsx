import type { ReactNode } from 'react'
import { InternetIcon, MobileIcon, TvIcon } from '../components/ui/FeatureIcons'

export type Feature = { title: string; desc: string; checks: string[]; icon: ReactNode }

export const features: Feature[] = [
  {
    title: 'Internet ultra-rapide',
    desc: "Profitez d'une connexion fibre performante sans coupure pour toute la famille.",
    checks: ["Débit jusqu'à 1 Gb/s", 'Wi-Fi 6 dernière génération', 'Installation incluse'],
    icon: <InternetIcon />,
  },
  {
    title: 'Forfait mobile généreux',
    desc: "Des forfaits avec data illimitée ou jusqu'à 200 Go selon vos besoins.",
    checks: ['Appels & SMS illimités', '5G incluse', 'Roaming Europe & DOM'],
    icon: <MobileIcon />,
  },
  {
    title: 'TV & streaming',
    desc: 'TV et streaming réunis dans une seule offre pensée pour vous !',
    checks: ['180+ chaînes TV incluses', 'Replay & enregistrement', 'Apps Netflix, Prime, Disney+'],
    icon: <TvIcon />,
  },
]
