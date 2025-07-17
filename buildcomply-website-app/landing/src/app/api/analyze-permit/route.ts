//================================================================
// FILE: /app/api/analyze-permit/route.ts
//================================================================

import { NextRequest, NextResponse } from 'next/server'

export async function POST(_request: NextRequest): Promise<NextResponse> {
  try {
    console.warn('=== PDF Analysis API Called ===')

    // TODO: Get file from FormData
    // TODO: Validate file type (PDF/DWG)
    // TODO: Check file size limits
    // TODO: Extract user ID from request
    // TODO: Verify user subscription tier
    // TODO: Check usage limits for user
    // TODO: Extract text/data from PDF
    // TODO: Analyze with AI (OpenAI/Claude)
    // TODO: Save analysis to database
    // TODO: Return structured analysis result

    return NextResponse.json(
      {
        success: false,
        message: 'Analysis API not implemented yet',
      },
      { status: 501 },
    )
  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json({ error: 'API not implemented' }, { status: 501 })
  }
}

// Export the runtime config to handle file uploads
export const runtime = 'nodejs'
