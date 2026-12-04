export type Usage = { id: string; label: string }

export const MAX_USAGES = 4

export const usages: Usage[] = [
  { id: 'surf_web', label: 'Internet au quotidien' },
  { id: 'netflix_svod', label: 'TV et Streaming (films, séries, replay)' },
  { id: 'telework', label: 'Télétravail (visio, envoi de fichiers)' },
  { id: 'play_online', label: 'Gaming / Jeux en ligne' },
]
