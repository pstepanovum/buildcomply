import { FooterData } from '@/src/data/footer'
import footerSeperator from '@/public/images/footer-seperator.svg'
import footerSeperatorDark from '@/public/images/footer-seperator-dark.svg'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-white pt-20 dark:bg-dark-300">
      <div className="container">
        <div className="mb-20 grid grid-cols-12 gap-8 max-lg:gap-y-10 max-lg:text-center">
          {/* Logo and description */}
          <div className="col-span-12 lg:col-span-6">
            <Link href="/" className="inline-block">
              <h2 className="mb-6 text-2xl font-bold dark:hidden">BuildComply</h2>
              <h2 className="mb-6 hidden text-2xl font-bold text-white dark:inline-block">BuildComply</h2>
            </Link>
            <p className="max-w-[350px] text-paragraph-light dark:text-paragraph-light max-lg:mx-auto">{FooterData.footerText}</p>
          </div>

          {/* Explore links */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h3 className="mb-6 text-lg font-medium">Explore</h3>
            <ul className="space-y-4">
              {FooterData.expolre.map((items) => (
                <li key={items.id}>
                  <Link
                    href={items.link}
                    className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                  >
                    {items.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources links */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h3 className="mb-6 text-lg font-medium">Resources</h3>
            <ul className="space-y-4">
              {FooterData.resources.map((items) => (
                <li key={items.id}>
                  <Link
                    href={items.link}
                    className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                  >
                    {items.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-2">
            <h3 className="mb-6 text-lg font-medium">Get In Touch</h3>
            <div className="space-y-4">
              <p className="text-paragraph-light dark:text-paragraph-light">Need Support?</p>
              <p>
                <Link
                  href={`mailto:${FooterData.email}`}
                  className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                >
                  {FooterData.email}
                </Link>
              </p>
              <p>
                <Link
                  href={`tel:${FooterData.phone.split(' ').join('')}`}
                  className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                >
                  {FooterData.phone}
                </Link>
              </p>
              
              {/* Social links */}
              <ul className="social-link flex items-center gap-5 pt-2 max-lg:justify-center">
                {FooterData.socialLinks.map((items) => (
                  <li key={items.id}>
                    <Link 
                      href={items.link} 
                      className="transition-opacity hover:opacity-80"
                      aria-label={`Follow us on ${items.name}`}
                    >
                      {items.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="seperator">
          <Image
            src={footerSeperator}
            alt="footer-seperator"
            className="w-full object-cover dark:hidden max-md:h-[1px]"
          />
          <Image
            src={footerSeperatorDark}
            alt="footer-seperator"
            className="hidden w-full object-cover dark:block max-md:h-[1px]"
          />
        </div>

        {/* Copyright and policy links */}
        <div className="py-10 max-lg:text-center">
          <div className="flex flex-wrap items-center justify-between gap-4 max-lg:flex-col max-lg:justify-center">
            <p className="text-paragraph-light dark:text-paragraph-light">{FooterData.copyright}</p>
            <ul className="flex flex-wrap items-center gap-8 max-lg:justify-center">
              <li>
                <Link
                  href="/privacy"
                  className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="relative inline-block overflow-hidden text-paragraph-light hover:text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-paragraph-light dark:hover:text-white dark:before:bg-white"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer