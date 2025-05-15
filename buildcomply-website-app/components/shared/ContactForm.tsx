'use client'
import { fadeUpAnimation } from '@/src/data/animation'
import useWhileInView from '@/src/hooks/useWhileInView'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const ContactForm = () => {
  const ref = useRef(null)
  const controlAnimation = useWhileInView(ref)
  return (
    <section className="relative mb-150">
      <div className="absolute left-1/2 -z-10 h-[550px] w-full -translate-x-1/2 bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>
      <motion.div
        className="container relative"
        ref={ref}
        initial="initial"
        animate={controlAnimation}
        variants={fadeUpAnimation}>
        <div className="mx-auto mb-12 max-w-[475px] text-center">
          <p className="section-tagline">Request Demo</p>

          <h2>See how BuildComply can improve your permitting process</h2>
        </div>
        <div className="relative z-10 mx-auto max-w-[850px]">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
            <div className="h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
            <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/25 blur-[145px]"></div>
            <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
          </div>
          <div className=" rounded-medium bg-white p-2.5 shadow-nav dark:bg-dark-200">
            <div className="rounded border border-dashed border-gray-100 bg-white p-12 dark:border-borderColor-dark dark:bg-dark-200 max-md:p-5">
              <form>
                <div className="grid grid-cols-12 max-md:gap-y-10 md:gap-8 md:gap-x-12">
                  <div className="max-md:col-span-full md:col-span-6">
                    <label
                      htmlFor="username"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Your name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="username"
                      placeholder="Full Name"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:placeholder:text-paragraph-light dark:focus:border-primary"
                    />
                  </div>
                  <div className="max-md:col-span-full md:col-span-6">
                    <label
                      htmlFor="email"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Work Email"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>
                  <div className="max-md:col-span-full md:col-span-6">
                    <label
                      htmlFor="company"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      placeholder="Your Company"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>
                  <div className="max-md:col-span-full md:col-span-6">
                    <label
                      htmlFor="phone"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      placeholder="(123) 456-7890"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>
                  <div className="col-span-full">
                    <label
                      htmlFor="interest"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      What are you most interested in?
                    </label>
                    <select
                      name="interest"
                      id="interest"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary">
                      <option value="">Select an option</option>
                      <option value="ai-plan-analysis">AI Plan Analysis</option>
                      <option value="permit-expediting">Permit Expediting</option>
                      <option value="zoning-analysis">Zoning Analysis (Deepblocks)</option>
                      <option value="document-processing">Document Processing</option>
                      <option value="permit-tracking">Permit Tracking</option>
                      <option value="full-solution">Complete Solution</option>
                    </select>
                  </div>
                  <div className="col-span-full">
                    <label
                      htmlFor="message"
                      className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Additional Information
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="5"
                      placeholder="Tell us about your current permitting challenges..."
                      className="block w-full resize-none rounded border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"></textarea>
                  </div>
                  <div className="col-span-full mx-auto text-center">
                    <button className="btn">Request Demo</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ContactForm