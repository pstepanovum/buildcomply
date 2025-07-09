//=======================================================
// FILE: (dashboard)/upgrade/page.tsx
//=======================================================

import React from 'react'

import { Pricing } from '@/app/(dashboard)/componenets/sections/pricing'
import CreamContainer from '@/app/(landing)/components/layout/cream-container'
const Page = () => {
  return (
    <CreamContainer>
      <Pricing className="text-center lg:pt-24 lg:pb-22" />
    </CreamContainer>
  )
}

export default Page
