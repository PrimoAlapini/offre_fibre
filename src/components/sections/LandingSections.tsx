import Advisor from './Advisor'
import Banner from './Banner'
import Disclaimer from './Disclaimer'
import Faq from './Faq'
import HowItWorks from './HowItWorks'
import WhyUs from './WhyUs'

const LandingSections = () => (
  <>
    <Banner />
    <WhyUs />
    <div className="pb-10">
      <HowItWorks />
    </div>
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-4 md:px-6 md:pt-6">
      <Advisor />
    </div>
    <Disclaimer />
    <Faq />
  </>
)

export default LandingSections
