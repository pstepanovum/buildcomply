//=======================================================
// FILE: (landing)/(main)/pricing/page.tsx
//=======================================================

import React from 'react'
import type { FC } from 'react'

import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import { Pricing } from '@/app/(landing)/components/sections/pricing'
import Pricing2 from '@/app/(landing)/components/sections/pricing2'

const Page: FC = () => {
  return (
    <CreamContainer>
      <Pricing className="text-center lg:pt-44 lg:pb-22" />
      <Pricing2 />
    </CreamContainer>
  )
}

export default Page
