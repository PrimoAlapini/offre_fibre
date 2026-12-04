export type CookieKey = 'facebook' | 'googleAds' | 'googleAnalytics' | 'microsoftAds'
export type CookieOptions = Record<CookieKey, boolean>

export const cookieOptions: { key: CookieKey; label: string; info: string; link: string }[] = [
  {
    key: 'facebook',
    label: 'Facebook Pixel',
    info: 'Identifie les visiteurs de Facebook',
    link: 'https://transparency.meta.com/fr-fr/',
  },
  {
    key: 'googleAds',
    label: 'Google Ads',
    info: 'Mesure les performances des campagnes Google',
    link: 'https://business.safety.google/privacy/',
  },
  {
    key: 'googleAnalytics',
    label: 'Google Analytics',
    info: "Mesure de l'audience",
    link: 'https://support.google.com/analytics/answer/6004245?hl=fr',
  },
  {
    key: 'microsoftAds',
    label: 'Microsoft Ads',
    info: 'Mesure les performances des campagnes Microsoft',
    link: 'https://help.ads.microsoft.com/#apex/ads/en/60226/23',
  },
]

export const allOptions = (value: boolean): CookieOptions => ({
  facebook: value,
  googleAds: value,
  googleAnalytics: value,
  microsoftAds: value,
})
