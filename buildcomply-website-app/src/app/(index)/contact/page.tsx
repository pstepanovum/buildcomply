import ContactInfo from '@/components/contact/ContactInfo'
import Footer from '@/components/footer/Footer'
import SecondaryNavbar from '@/components/navbar/SecondaryNavbar'
import ContactForm from '@/components/shared/ContactForm'
import NewsLetter from '@/components/shared/NewsLetter'
import PageHero from '@/components/shared/PageHero'

export const metadata = {
  title: 'Contact BuildComply | Miami Permit Automation',
}

const page = () => {
  return (
    <>
      <SecondaryNavbar />
      <main>
        <PageHero
          subtitle="GET IN TOUCH"
          title="Contact our permit experts <br/> for assistance"
          paragraph="Have questions about Miami's permitting process? Our team is here to help you navigate the complexities and streamline your approval timeline."
        />
        <ContactInfo />
        <ContactForm />
        <NewsLetter />
      </main>
      <Footer />
    </>
  )
}

export default page