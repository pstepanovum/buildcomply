//=======================================================
// FILE: (dashboard)/upgrade/page.tsx
//=======================================================

import React from 'react';

import CreamContainer from '@/app/(landing)/components/layout/cream-container';
import { Pricing } from '@/app/(dashboard)/componenets/sections/pricing';
const Page = () => {
  return (
    <CreamContainer>
      <Pricing className="text-center lg:pt-24 lg:pb-22" />
    </CreamContainer>
  );
};

export default Page;
