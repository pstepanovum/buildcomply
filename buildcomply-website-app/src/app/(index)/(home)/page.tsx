import FooterV2 from '@/components/footer/FooterV2'
import Cta from '@/components/home-1/Cta'
import Faq from '@/components/home-1/Faq'
import Hero from '@/components/home-1/Hero'
import Integration from '@/components/home-1/Integration'
import Solution from '@/components/home-1/Solution'
import Vision from '@/components/home-1/Vision'
import PrimaryNavbar from '@/components/navbar/PrimaryNavbar'
import Clients from '@/components/shared/Clients'
import Counter from '@/components/shared/Counter'
import PermitBlog from '@/components/shared/PermitBlog'
import Services from '@/components/shared/Services'
import Testimonial from '@/components/shared/Testimonial'

export const metadata = {
  title: 'BuildComply - AI-powered solutions for permit management',
  description:
    'BuildComply streamlines the entire permit lifecycle with automated tools, minimizing errors and speeding up approvals for all types of permits in the Miami Metro Area.',
  image: '/images/home-hero.jpg',
  url: 'https://buildcomply.com',
  type: 'website',
}

export default function Home() {
  return (
    <>
      <PrimaryNavbar />
      <main>
        <Hero />
        <Clients />
        <Services />
        <Counter />
        <Vision />
        <Solution />
        <Integration />
        <Faq />
        <Testimonial />
        <PermitBlog />
        <Cta />
      </main>
      <FooterV2 />
    </>
  )
}
