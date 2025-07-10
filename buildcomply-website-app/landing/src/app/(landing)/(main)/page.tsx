//===========================================================
// FILE: (landing)/(main)/page.tsx
//===========================================================

import type { FC } from 'react'

import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import { FAQ } from '@/app/(landing)/components/sections/faq'
// import { Features } from '@/app/(landing)/components/sections/features'
import Hero from '@/app/(landing)/components/sections/hero'
// import Logos from '@/app/(landing)/components/sections/logos'
import { Pricing } from '@/app/(landing)/components/sections/pricing'
// import { ResourceAllocation } from '@/app/(landing)/components/sections/resource-allocation'
// import { Testimonials } from '@/app/(landing)/components/sections/testimonials'

const Home: FC = () => {
  return (
    <>
      <CreamContainer className="via-muted to-muted/80">
        <Hero />
        {/* 

        <Logos />
        <Features /> 
        
        <ResourceAllocation />
        */}
      </CreamContainer>
      {/*  <Testimonials /> */}
      <CreamContainer variant="bottom">
        <Pricing />
        <FAQ />
      </CreamContainer>
    </>
  )
}

export default Home
