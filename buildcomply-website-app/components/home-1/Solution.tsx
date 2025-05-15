import solutionImageDark from '@/public/images/solution/solution-dark.png'
import solutionImage from '@/public/images/solution/solution.png'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import Link from 'next/link'
import SolutionAnimation from './SolutionAnimation'

const Solution = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-150 pt-[160px] dark:bg-dark-300 max-lg:pb-150 max-lg:pt-20 lg:pb-15">
      <div className="container">
        <div className="grid grid-cols-2 items-center gap-10 max-md:grid-cols-1 1xl:gap-x-24">
          <div className="max-md:order-2">
            <div className="relative pt-150 lg:px-150 lg:py-150">
              <div className="relative mx-auto aspect-video w-[250px] lg:w-[300px]">
                <Image src={solutionImage} alt="permit solution image" className="dark:hidden" />
                <Image src={solutionImageDark} alt="permit solution image" className="hidden dark:inline-block" />
                <SolutionAnimation />
              </div>
            </div>
          </div>
          <div className="max-md:order-1 lg:-mt-15">
            <p className="section-tagline">Permit Solutions</p>
            <h2 className="mb-8 max-lg:mb-4">Streamline your entire permitting process from start to finish</h2>
            <p className="mb-11 max-lg:mb-6">
              BuildComply's comprehensive platform handles every step of permit management, from initial plan review to final approval, helping Miami builders avoid delays and costly mistakes.
            </p>
            <ul className="mb-14 flex flex-wrap max-lg:mb-6 max-md:flex-col max-md:gap-y-5 lg:items-center lg:justify-start lg:space-x-8">
              <li className="relative flex items-center gap-x-2 whitespace-nowrap">
                <FontAwesomeIcon icon={faCheck} className="text-paragraph dark:text-primary" />
                <span className="font-jakarta_sans font-medium dark:text-white">24/7 Access</span>
              </li>
              <li className="relative flex items-center gap-x-2 whitespace-nowrap">
                <FontAwesomeIcon icon={faCheck} className="text-paragraph dark:text-primary" />
                <span className="font-jakarta_sans font-medium dark:text-white">Real-time Updates</span>
              </li>
              <li className="relative flex items-center gap-x-2 whitespace-nowrap">
                <FontAwesomeIcon icon={faCheck} className="text-paragraph dark:text-primary" />
                <span className="font-jakarta_sans font-medium dark:text-white">AI-Powered Analysis</span>
              </li>
            </ul>
            <Link href="/request-demo" className="btn-outline">
              Request Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solution