//=======================================================
// FILE: (dashboard)/dashboard/page.tsx - UPDATED WITH EXPERIMENT
//=======================================================

'use client'

import type { FC } from 'react'

import CreamContainer from '@/app/(dashboard)/components/layout/cream-container'
import DashboardHeader from '@/app/(dashboard)/components/sections/dashboard-header'
import { DashboardFAQ } from '@/app/(dashboard)/components/sections/faq'
import FileUploadSection from '@/app/(dashboard)/components/sections/file-upload'
import { useAuth } from '@/contexts/AuthContext'

const DashboardPage: FC = () => {
  const { userProfile } = useAuth()

  return (
    <>
      <CreamContainer className="via-muted to-muted/80" variant="bottom">
        <div className="mx-auto max-w-[min(90%,900px)] pt-32 pb-16 lg:pt-40">
          {/* Header */}
          <DashboardHeader subscriptionTier={userProfile?.subscriptionTier || 'free'} className="mb-10" />

          {/* NPM PDF Upload Test <NpmPdfExperiment /> */}

          <FileUploadSection />

          <DashboardFAQ />
        </div>
      </CreamContainer>
    </>
  )
}

export default DashboardPage
