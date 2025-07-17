//=============================================================
// FILE: lib/types/firebase.ts
//=============================================================

import { Timestamp } from 'firebase/firestore'

// User Analysis Record - tracks each permit analysis
export interface UserAnalysis {
  id: string
  userId: string
  fileName: string
  permitType: 'water-connection' | 'sewage-connection' | 'water-sewage-combo'
  status: 'processing' | 'completed' | 'failed'
  createdAt: Timestamp

  // File info
  pdfSizeBytes: number

  // Results (optional - filled after processing)
  complianceStatus?: 'passed' | 'failed' | 'review_required'
  extractedImages?: number
  processingTimeMs?: number
}

// Monthly usage tracking per user
export interface UserUsage {
  userId: string
  month: string // Format: "2025-01"
  totalAnalyses: number
  subscriptionTier: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Usage limits by subscription tier
export const USAGE_LIMITS = {
  free: { analysesPerMonth: 0 },
  starter: { analysesPerMonth: 25 },
  professional: { analysesPerMonth: -1 }, // unlimited
  enterprise: { analysesPerMonth: -1 }, // unlimited
} as const

export type SubscriptionTier = keyof typeof USAGE_LIMITS

// Simple helper to check if user is free
export const isFreeUser = (tier: string): boolean => {
  return tier === 'free'
}

// Helper to check if user has paid subscription
export const hasPaidSubscription = (tier: string): boolean => {
  return tier !== 'free'
}
