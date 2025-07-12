//=======================================================
// FILE: (landing)/(main)/about/page.tsx
//=======================================================

import type { FC } from 'react'

import { DashedLine } from '@/app/(landing)/components/dashed-line'
import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import About from '@/app/(landing)/components/sections/about'
import { AboutHero } from '@/app/(landing)/components/sections/about-hero'
import { Team } from '@/app/(landing)/components/sections/team'

const AboutPage: FC = () => {
  return (
    <CreamContainer>
      <div className="py-28 lg:py-32 lg:pt-44">
        <AboutHero />

        <About />
        <div className="pt-28 lg:pt-32">
          <DashedLine className="container max-w-5xl scale-x-115" />
           {/* <Team /> */}
        </div>
      </div>
    </CreamContainer>
  )
}

export default AboutPage
