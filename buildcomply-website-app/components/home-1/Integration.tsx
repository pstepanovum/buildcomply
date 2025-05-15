import Link from 'next/link'
import IntegrationAnimation from './IntegrationAnimation'

const Integration = () => {
  return (
    <section className="bg-white pb-150 dark:bg-dark-300 max-md:pb-20">
      <div className="container relative z-10">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="section-tagline">Seamless Integrations</p>

          <h2 className="mb-8">Connect with essential tools for builders and developers</h2>
          <p className="mb-10">
            BuildComply integrates with CAD software, Deepblocks zoning analysis, document management systems, and Miami's permit database to create a complete ecosystem for permit management.
          </p>

          <Link href="/services/deepblocks" className="btn-outline">
            View Integrations
          </Link>
        </div>
        <IntegrationAnimation />
      </div>
    </section>
  )
}

export default Integration