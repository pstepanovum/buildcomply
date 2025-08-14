// =========================================================================
// FILE: src/app/api/analyze-water-sewage/route.ts
// =========================================================================

import { NextRequest, NextResponse } from 'next/server'

import OpenAI from 'openai'

const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DEBUG === 'true'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { imageUrls, analysisId, fileName } = await request.json()

    if (isDev) {
      console.warn(`=== ANALYSIS DEBUG START ===`)
      console.warn(`Analysis ID: ${analysisId}`)
      console.warn(`File Name: ${fileName}`)
      console.warn(`Number of images: ${imageUrls?.length || 0}`)
      console.warn(`Image URLs:`, imageUrls)
    }

    if (!imageUrls || !Array.isArray(imageUrls) || imageUrls.length === 0) {
      if (isDev) {
        console.error(`ERROR: No valid image URLs provided`)
      }
      return NextResponse.json({ error: 'No image URLs provided' }, { status: 400 })
    }

    // Simple accessibility test - just test the first image
    if (isDev) {
      console.warn(`Testing accessibility of first image...`)
    }

    try {
      const testUrl = imageUrls[0]
      if (isDev) {
        console.warn(`Testing URL: ${testUrl}`)
      }

      const testResponse = await fetch(testUrl, {
        method: 'HEAD',
        headers: {
          'User-Agent': 'BuildComply-Analysis/1.0',
        },
      })

      if (isDev) {
        console.warn(`Test response: ${testResponse.status} ${testResponse.statusText}`)
        console.warn(`Content-Type: ${testResponse.headers.get('content-type')}`)
        console.warn(`Content-Length: ${testResponse.headers.get('content-length')}`)
      }

      if (!testResponse.ok) {
        return NextResponse.json(
          {
            error: 'Images not accessible',
            details: `HTTP ${testResponse.status}: ${testResponse.statusText}`,
            debugInfo: {
              testedUrl: testUrl,
              status: testResponse.status,
              statusText: testResponse.statusText,
            },
          },
          { status: 400 },
        )
      }
    } catch (fetchError) {
      if (isDev) {
        console.error(`Fetch test failed:`, fetchError)
      }
      return NextResponse.json(
        {
          error: 'Cannot access images',
          details: fetchError instanceof Error ? fetchError.message : 'Network error',
          debugInfo: {
            errorType: fetchError?.constructor?.name,
            message: fetchError instanceof Error ? fetchError.message : 'Unknown error',
          },
        },
        { status: 400 },
      )
    }

    if (isDev) {
      console.warn(`✅ Image accessibility confirmed, proceeding with OpenAI analysis...`)
    }

    // Simple prompt
    const prompt = `Analyze these water and sewage permit plan images. Provide a comprehensive analysis covering:

1. Project Information (name, address, company, dates)
2. Plan Type and technical specifications
3. Code compliance assessment 
4. Required corrections if any
5. Permit recommendation

Be specific and detailed in your analysis.`

    // Prepare OpenAI messages with proper typing
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content:
          'You are an expert water and sewage permit reviewer. Analyze the provided images and give detailed feedback.',
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: prompt,
          },
          ...imageUrls.slice(0, 5).map((url: string) => ({
            type: 'image_url' as const,
            image_url: {
              url: url,
              detail: 'high' as const,
            },
          })),
        ],
      },
    ]

    if (isDev) {
      console.warn(`Sending to OpenAI with ${imageUrls.length} images...`)
      console.warn(
        `Message structure:`,
        JSON.stringify(
          {
            model: 'gpt-4o',
            messagesCount: messages.length,
            imageCount: imageUrls.length,
          },
          null,
          2,
        ),
      )
    }

    // Call OpenAI
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      max_tokens: 4000,
      temperature: 0.1,
    })

    if (isDev) {
      console.warn(`OpenAI Response received`)
      console.warn(`Finish reason: ${response.choices[0].finish_reason}`)
      console.warn(`Tokens used: ${response.usage?.total_tokens}`)
    }

    const analysisText = response.choices[0].message.content

    if (!analysisText) {
      if (isDev) {
        console.error(`ERROR: No content in OpenAI response`)
      }
      return NextResponse.json(
        {
          error: 'No analysis content received',
          debugInfo: {
            finishReason: response.choices[0].finish_reason,
            tokensUsed: response.usage?.total_tokens,
          },
        },
        { status: 500 },
      )
    }

    if (isDev) {
      console.warn(`Analysis text length: ${analysisText.length} characters`)
      console.warn(`Analysis preview: ${analysisText.substring(0, 200)}...`)
    }

    // Check for common "can't see images" responses
    const cannotSeeIndicators = [
      'unable to analyze images',
      "can't see images",
      'cannot view images',
      'unable to directly analyze',
      "can't analyze the specific details",
      "I'm not able to view",
      "I'm unable to",
    ]

    const lowerText = analysisText.toLowerCase()
    const cannotSeeImage = cannotSeeIndicators.some((indicator) => lowerText.includes(indicator.toLowerCase()))

    if (cannotSeeImage) {
      if (isDev) {
        console.warn(`⚠️ OpenAI claims it cannot see images`)
        console.warn(`Response text: ${analysisText.substring(0, 500)}`)
      }

      return NextResponse.json(
        {
          error: 'OpenAI Vision cannot process images',
          details: 'The AI model reports it cannot see the provided images',
          debugInfo: {
            responsePreview: analysisText.substring(0, 300),
            detectedIndicators: cannotSeeIndicators.filter((indicator) => lowerText.includes(indicator.toLowerCase())),
          },
        },
        { status: 500 },
      )
    }

    // Parse the analysis text into sections
    const extractSection = (text: string, startPattern: string, endPattern?: string): string => {
      const regex = new RegExp(
        `###?\\s*\\d*\\.?\\s*${startPattern}[:\\s]*([\\s\\S]*?)(?=###?\\s*\\d*\\.?\\s*${endPattern}|$)`,
        'i',
      )
      const match = text.match(regex)
      return match ? match[1].trim() : ''
    }

    // Extract sections from the analysis
    const projectInfo = extractSection(analysisText, 'Project Information', 'Plan Type')
    const planType = extractSection(analysisText, 'Plan Type', 'Code Compliance')
    const codeCompliance = extractSection(analysisText, 'Code Compliance', 'Required Corrections')
    const corrections = extractSection(analysisText, 'Required Corrections', 'Permit Recommendation')
    const recommendations = extractSection(analysisText, 'Permit Recommendation')

    if (isDev) {
      console.warn(`Extracted sections:`)
      console.warn(`- Project Info: ${projectInfo.length} chars`)
      console.warn(`- Plan Type: ${planType.length} chars`)
      console.warn(`- Code Compliance: ${codeCompliance.length} chars`)
      console.warn(`- Corrections: ${corrections.length} chars`)
      console.warn(`- Recommendations: ${recommendations.length} chars`)
    }

    // Determine compliance status based on recommendations
    let overallCompliance = 'NEEDS_REVIEW'
    let permitStatus = 'NEEDS_REVIEW'

    const recommendationsLower = recommendations.toLowerCase()

    if (
      recommendationsLower.includes('approval with conditions') ||
      recommendationsLower.includes('approve with conditions')
    ) {
      overallCompliance = 'PASS'
      permitStatus = 'APPROVE_WITH_CONDITIONS'
    } else if (recommendationsLower.includes('approval') || recommendationsLower.includes('approve')) {
      overallCompliance = 'PASS'
      permitStatus = 'APPROVE'
    } else if (recommendationsLower.includes('reject') || recommendationsLower.includes('major issues')) {
      overallCompliance = 'FAIL'
      permitStatus = 'REJECT'
    }

    // Build comprehensive analysis object
    const analysis = {
      overallCompliance,
      permitStatus,
      summary: analysisText.substring(0, 300) + (analysisText.length > 300 ? '...' : ''),
      fullAnalysisText: analysisText,
      projectInformation: projectInfo || 'Project information not clearly identified in the plans.',
      planTypeAndScope: planType || 'Plan type and scope details not available.',
      codeComplianceAssessment: codeCompliance || 'Code compliance assessment not provided.',
      requiredCorrections: corrections || 'No specific corrections identified.',
      permitRecommendation: recommendations || 'Permit recommendation not clearly stated.',
      // Additional fields for comprehensive display
      technicalSpecifications: planType, // Alias for compatibility
      recommendations: recommendations, // Alias for compatibility
    }

    if (isDev) {
      console.warn(`✅ Analysis completed successfully`)
      console.warn(`=== ANALYSIS DEBUG END ===`)
    }

    return NextResponse.json({
      success: true,
      analysis,
      metadata: {
        analysisId,
        fileName,
        pagesAnalyzed: imageUrls.length,
        tokensUsed: response.usage?.total_tokens || 0,
        model: 'gpt-4o',
        analyzedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    if (isDev) {
      console.error(`=== ANALYSIS ERROR ===`)
      console.error(`Error type: ${error?.constructor?.name}`)
      console.error(`Error message: ${error instanceof Error ? error.message : 'Unknown'}`)
      console.error(`Error stack:`, error instanceof Error ? error.stack : 'No stack')
      console.error(`=== ERROR END ===`)
    }

    return NextResponse.json(
      {
        error: 'Analysis failed',
        details: error instanceof Error ? error.message : 'Unknown error',
        debugInfo: isDev
          ? {
              errorType: error?.constructor?.name,
              stack: error instanceof Error ? error.stack?.split('\n').slice(0, 5) : undefined,
            }
          : undefined,
      },
      { status: 500 },
    )
  }
}
