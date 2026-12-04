import CookieConsent from '../components/cookies/CookieConsent'
import FunnelStep from '../components/form/FunnelStep'
import Hero from '../components/hero/Hero'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import LandingSections from '../components/sections/LandingSections'
import { FunnelContext } from '../context/funnelContext'
import { useFunnel } from '../hooks/useFunnel'

const MetaPage = () => {
  const { current, progress, isLanding, data, goTo, back, start } = useFunnel()

  return (
    <FunnelContext.Provider value={start}>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-gray-900">
        <Header progress={progress} />
        {isLanding ? (
          <>
            <Hero onSelectOffer={() => goTo('provider')} />
            <LandingSections />
          </>
        ) : (
          <FunnelStep step={current} data={data} goTo={goTo} back={back} />
        )}
        <Footer />
        <CookieConsent />
      </div>
    </FunnelContext.Provider>
  )
}

export default MetaPage
