//=============================================================
// FILE: app/api/check-subscription/route.ts
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import { doc, getDoc } from 'firebase/firestore'

import { db } from '@/lib/firebase'
import { isFreeUser, hasPaidSubscription } from '@/lib/types/firebase'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { userId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        {
          hasAccess: false,
          tier: 'free',
        },
        { status: 400 },
      )
    }

    // Get user document from Firestore
    const userDoc = await getDoc(doc(db, 'users', userId))

    if (!userDoc.exists()) {
      return NextResponse.json({
        hasAccess: false,
        tier: 'free',
      })
    }

    const userData = userDoc.data()
    const userTier = userData.subscriptionTier || 'free'
    const hasAccess = hasPaidSubscription(userTier)

    return NextResponse.json({
      hasAccess,
      tier: userTier,
      upgradeRequired: isFreeUser(userTier),
    })
  } catch (error) {
    console.error('Error checking subscription:', error)
    return NextResponse.json(
      {
        hasAccess: false,
        tier: 'free',
        error: 'Subscription check failed',
      },
      { status: 500 },
    )
  }
}
