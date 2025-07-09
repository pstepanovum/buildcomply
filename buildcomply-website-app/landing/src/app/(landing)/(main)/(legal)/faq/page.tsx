//========================================================
// FILE: (landing)/(main)/(legal)/faq/page.tsx
//========================================================

import React from 'react';

import { DashedLine } from '@/app/(landing)/components/dashed-line';
import CreamContainer from '@/app/(landing)/components/layout/cream-container';
import { FAQ } from '@/app/(landing)/components/sections/faq';
import { Testimonials } from '@/app/(landing)/components/sections/testimonials';

const Page = () => {
  return (
    <CreamContainer>
      <FAQ
        className="py-28 text-center lg:pt-44 lg:pb-32"
        className2="max-w-xl lg:grid-cols-1"
        headerTag="h1"
      />
      <DashedLine className="mx-auto max-w-xl" />
      <Testimonials dashedLineClassName="hidden" />
    </CreamContainer>
  );
};

export default Page;
