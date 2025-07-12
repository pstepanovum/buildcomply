//=============================================================
// FILE: app/api/check-verification/route.ts
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import { doc, getDoc } from 'firebase/firestore'

import { db } from '@/lib/firebase'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { userId } = await request.json()

    if (!userId) {
      return NextResponse.json({ isVerified: false }, { status: 400 })
    }

    // Check user's verification status in Firestore
    const userDoc = await getDoc(doc(db, 'users', userId))

    if (!userDoc.exists()) {
      return NextResponse.json({ isVerified: false }, { status: 404 })
    }

    const userData = userDoc.data()
    const isVerified = userData.isVerified || false

    return NextResponse.json({ isVerified })
  } catch (error) {
    console.error('Error checking verification status:', error)
    return NextResponse.json({ isVerified: false }, { status: 500 })
  }
}
