//=============================================================
// FILE: app/api/validate-user/route.ts
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import { doc, getDoc } from 'firebase/firestore'

import { db } from '@/lib/firebase'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { uid } = await request.json()

    // Validate input
    if (!uid || typeof uid !== 'string' || uid.trim().length === 0) {
      return NextResponse.json(
        {
          error: 'Invalid user ID provided',
        },
        { status: 400 },
      )
    }

    // Sanitize the uid to prevent injection attacks
    const sanitizedUid = uid.trim()

    // Check if uid follows Firebase UID pattern (basic validation)
    if (!/^[a-zA-Z0-9]{28}$/.test(sanitizedUid) && !/^[a-zA-Z0-9_-]{10,}$/.test(sanitizedUid)) {
      return NextResponse.json(
        {
          error: 'Invalid user ID format',
        },
        { status: 400 },
      )
    }

    // Check user's profile in Firestore
    const userDoc = await getDoc(doc(db, 'users', sanitizedUid))

    if (!userDoc.exists()) {
      return NextResponse.json({
        exists: false,
        isVerified: false,
      })
    }

    const userData = userDoc.data()

    // Validate user data structure
    if (!userData || typeof userData !== 'object') {
      return NextResponse.json({
        exists: false,
        isVerified: false,
      })
    }

    // Extract verification status with fallback
    const isVerified = Boolean(userData.isVerified)

    // Additional security: Check if user data is complete
    const hasRequiredFields = userData.uid && userData.email && userData.createdAt

    if (!hasRequiredFields) {
      return NextResponse.json({
        exists: false,
        isVerified: false,
      })
    }

    // Return validation results
    return NextResponse.json({
      exists: true,
      isVerified,
      // Don't return sensitive user data to client
    })
  } catch (error) {
    console.error('Error validating user:', error)

    // Don't expose internal error details to client
    return NextResponse.json(
      {
        error: 'User validation failed',
        exists: false,
        isVerified: false,
      },
      { status: 500 },
    )
  }
}
