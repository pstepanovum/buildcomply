//=======================================================
// FILE: (dashboard)/components/sections/dashboard-header.tsx
//=======================================================

'use client'

import type { FC } from 'react'

import { MapPin } from 'lucide-react'

import { Badge } from '@/app/(landing)/components/ui/badge'

interface DashboardHeaderProps {
  title?: string
  description?: string
  subscriptionTier?: string
  location?: string
  className?: string
}

const DashboardHeader: FC<DashboardHeaderProps> = ({
  title = 'Water & Sewage Permit Intelligence',
  description = 'Upload your water and sewage plans and get instant WASD compliance validation',
  subscriptionTier = 'FREE',
  location = 'Miami-Dade County',
  className,
}) => {
  return (
    <div className={className}>
      <h1 className="mb-3 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted-foreground text-lg">{description}</p>
      <div className="mt-2 flex items-center gap-2">
        <Badge variant="outline" className="text-xs">
          {subscriptionTier.toUpperCase()} PLAN
        </Badge>
        <MapPin className="text-muted-foreground size-4" />
        <span className="text-muted-foreground text-sm">{location}</span>
      </div>
    </div>
  )
}

export default DashboardHeader
