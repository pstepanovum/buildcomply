import Questions from './Questions'

const Faq = () => {
  return (
    <section className=" relative overflow-hidden bg-gray pb-[130px] pt-150 dark:bg-dark max-md:py-20">
      <div className="container relative z-10">
        <div className="grid grid-cols-2 gap-10 max-lg:grid-cols-1 1xl:gap-x-24 ">
          <div>
            <p className="section-tagline">FAQ</p>
            <h2 className="mb-8">
              Common Questions <br />
              About BuildComply
            </h2>
            <p>
              Learn how BuildComply streamlines the permit process for Miami builders and developers. Our AI-powered platform automates document processing, analyzes plans, and integrates with Deepblocks for comprehensive zoning analysis.
            </p>
          </div>
          <Questions />
        </div>
      </div>
    </section>
  )
}

export default Faq