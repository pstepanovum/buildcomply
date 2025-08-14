// /api/analyze-pdf-direct/route.ts
import { NextRequest, NextResponse } from 'next/server'

import OpenAI from 'openai'

const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DEBUG === 'true'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const formData = await request.formData()
    const pdfFile = formData.get('pdf') as File
    const fileName = formData.get('fileName') as string
    const analysisId = formData.get('analysisId') as string

    if (isDev) {
      console.warn(`=== DIRECT PDF ANALYSIS START ===`)
      console.warn(`Analysis ID: ${analysisId}`)
      console.warn(`File Name: ${fileName}`)
      console.warn(`File Size: ${(pdfFile?.size / 1024 / 1024).toFixed(2)} MB`)
    }

    if (!pdfFile) {
      return NextResponse.json({ error: 'No PDF file provided' }, { status: 400 })
    }

    // Step 1: Upload PDF to OpenAI Files API
    const fileBuffer = Buffer.from(await pdfFile.arrayBuffer())

    const openaiFile = await openai.files.create({
      file: new File([fileBuffer], fileName, { type: 'application/pdf' }),
      purpose: 'user_data',
    })

    if (isDev) {
      console.warn(`✅ PDF uploaded to OpenAI: ${openaiFile.id}`)
    }

    // Step 2: Analyze PDF with direct compliance determination
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a senior water and sewage permit reviewer for Miami-Dade Water and Sewer Department (WASD) with 20+ years of experience. 

You are an expert in:
- Miami-Dade County Code Chapter 32 (Water and Sewer)
- Florida Building Code - Plumbing
- International Plumbing Code (IPC)
- Miami-Dade WASD Standard Details and Specifications
- State of Florida DEP regulations
- Cross-connection control requirements
- Backflow prevention standards

Your job is to ANALYZE the permit documents and MAKE COMPLIANCE DECISIONS - not just verify or check, but actually determine what is compliant, what is not, and what needs to be fixed.`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'file',
              file: {
                file_id: openaiFile.id,
              },
            },
            {
              type: 'text',
              text: `
ANALYZE this water and sewage permit document and MAKE DEFINITIVE COMPLIANCE DECISIONS for Miami-Dade WASD standards. 

DO NOT say "verify this", "check that", "requires verification", or "not explicitly detailed" - actually ANALYZE what you see and MAKE DECISIONS.

### CRITICAL INSTRUCTIONS:
- EXAMINE the actual content in the PDF
- DETERMINE compliance based on what is shown
- IDENTIFY specific problems with exact solutions
- MAKE definitive approval/rejection decisions
- CALCULATE and VERIFY fixture loads, pipe sizes, slopes
- MEASURE and ASSESS dimensions, layouts, specifications
- STATE exactly what IS compliant and what IS NOT compliant

### 1. PROJECT INFORMATION
ANALYZE the document and EXTRACT:
- What is the exact project name and scope?
- What is the complete address and property details?
- Who are the applicant, contractor, and engineer with license numbers?
- What type and size of building is this?
- What specific permits are being requested?

### 2. TECHNICAL ANALYSIS - BE SPECIFIC

**WATER SYSTEM ANALYSIS:**
- EXAMINE service line sizes shown - are they 3/4" minimum for residential or larger for commercial as required?
- LOOK FOR water meter specifications - are they properly sized and located?
- FIND backflow prevention devices - are RPZ valves, vacuum breakers properly specified?
- CALCULATE water demand - does the service size match fixture unit demand?
- CHECK cross-connection control - are all connections properly protected?

**SEWER SYSTEM ANALYSIS:**
- MEASURE sewer line sizes - are they minimum 4" for residential building drains?
- CALCULATE slopes - are they minimum 2% for 4" lines, 1% for larger lines?
- EXAMINE connection depths - are they minimum 12" below frost line?
- COUNT fixtures - are cleanouts provided every 100 feet and at direction changes?
- ASSESS grease trap requirements - required for commercial kitchens, not typical residential

**PLUMBING CODE ANALYSIS:**
- COUNT fixture units and CALCULATE total load
- VERIFY pipe sizing matches fixture unit calculations per IPC Table 610.3
- EXAMINE vent system - are vents properly sized per IPC Table 916.1?
- CHECK drainage slopes - minimum 1/4" per foot for horizontal drains
- EVALUATE ADA compliance - are accessible fixtures at proper heights and clearances?

### 3. MIAMI-DADE SPECIFIC REQUIREMENTS
DETERMINE compliance with local requirements:
- Service line minimum 3/4" copper or approved equivalent
- Backflow prevention required for all connections
- Building sewer minimum 4" PVC with proper bedding
- Cleanouts required at property line and building
- Impact fees calculated based on fixture count
- Hurricane tie-down requirements for equipment

### 4. MAKE SPECIFIC DETERMINATIONS
For each requirement, STATE:
- "COMPLIANT: [specific finding]" OR
- "NON-COMPLIANT: [specific violation] - SOLUTION: [exact fix needed]"

### 5. FINAL DECISION
Based on your analysis, DECIDE:
- **APPROVE** - all requirements met, construction can proceed
- **CONDITIONALLY APPROVE** - minor issues, list specific conditions
- **REJECT** - major violations, requires plan revision and resubmittal

PROVIDE specific code section references and exact measurements/calculations to support your decision.

ANALYZE THE ACTUAL DOCUMENT CONTENT - don't just say things need verification!
              `,
            },
          ],
        },
      ],
      max_tokens: 6000,
      temperature: 0.1,
    })

    const analysisText = completion.choices[0].message.content

    if (!analysisText) {
      return NextResponse.json({ error: 'No analysis content received' }, { status: 500 })
    }

    if (isDev) {
      console.warn(`📝 Analysis generated (${analysisText.length} characters)`)
    }

    // Check if AI can actually see the PDF
    const cannotSeeIndicators = [
      'cannot access the pdf',
      'unable to view the file',
      'cannot see the document',
      'file is not accessible',
      'cannot process the pdf',
      'unable to analyze the document',
      'document is not visible',
    ]

    const lowerText = analysisText.toLowerCase()
    const cannotSeePDF = cannotSeeIndicators.some((indicator) => lowerText.includes(indicator))

    if (cannotSeePDF) {
      if (isDev) {
        console.warn(`⚠️ AI reports it cannot see the PDF file`)
      }

      try {
        await openai.files.delete(openaiFile.id)
      } catch (deleteError) {
        console.warn('Failed to delete OpenAI file:', deleteError)
      }

      return NextResponse.json(
        {
          error: 'OpenAI cannot access PDF',
          details:
            "The AI model reports it cannot see the PDF file. This might be a temporary issue with OpenAI's PDF processing.",
          fallbackSuggestion: 'Try uploading the PDF again.',
          analysisText: analysisText,
        },
        { status: 500 },
      )
    }

    // Parse the analysis into structured sections
    const analysis = parseAnalysisResponse(analysisText)

    // Clean up - delete the uploaded file from OpenAI
    try {
      await openai.files.delete(openaiFile.id)
      if (isDev) {
        console.warn(`✅ Cleaned up OpenAI file: ${openaiFile.id}`)
      }
    } catch (deleteError) {
      if (isDev) {
        console.warn('⚠️ Failed to delete OpenAI file:', deleteError)
      }
    }

    if (isDev) {
      console.warn(`✅ Direct PDF analysis completed successfully`)
      console.warn(`📊 Token usage: ${completion.usage?.total_tokens}`)
      console.warn(`=== DIRECT PDF ANALYSIS END ===`)
    }

    return NextResponse.json({
      success: true,
      analysis: {
        ...analysis,
        fullAnalysisText: analysisText,
      },
      metadata: {
        analysisId,
        fileName,
        method: 'direct_pdf',
        model: 'gpt-4o',
        tokensUsed: completion.usage?.total_tokens || 0,
        promptTokens: completion.usage?.prompt_tokens || 0,
        completionTokens: completion.usage?.completion_tokens || 0,
        openaiFileId: openaiFile.id,
        analyzedAt: new Date().toISOString(),
        fileSize: pdfFile.size,
        analysisLength: analysisText.length,
      },
      sources: {
        // Miami-Dade County Official Sources
        miamiBadeCountyCode: {
          title: 'Miami-Dade County Code Chapter 32 - Water and Sewer Regulations',
          url: 'https://library.municode.com/fl/miami_-_dade_county/codes/code_of_ordinances?nodeId=PTIIICOOR_CH32WASERE',
          alternativeUrl: 'http://miamidade.elaws.us/code/coor_ch32',
          description: 'Official Miami-Dade County ordinances governing water and sewer regulations',
        },
        wasdDepartment: {
          title: 'Miami-Dade Water and Sewer Department (WASD)',
          url: 'https://www.miamidade.gov/global/water/home.page',
          description: 'Official WASD website with services, standards, and requirements',
        },
        wasdDesignStandards: {
          title: 'WASD Design & Construction Standards',
          url: 'https://www.miamidade.gov/water/design-construction-standards.asp',
          description: 'Official design and construction standards for water and sewer infrastructure',
        },
        wasdDevelopment: {
          title: 'WASD Development Services',
          url: 'https://www.miamidade.gov/water/construction-development.asp',
          description: 'Development plan review, permits, and service agreements',
        },
        wasdServiceAgreements: {
          title: 'Water or Sewer Service Agreement',
          url: 'https://www.miamidade.gov/water/construction-new-service.asp',
          description: 'Service agreements for new water and sewer connections',
        },
        // Florida State Codes
        floridaBuildingCodePlumbing: {
          title: '2023 Florida Building Code - Plumbing (8th Edition)',
          url: 'https://up.codes/viewer/florida/fl-plumbing-code-2023',
          alternativeUrl: 'https://codes.iccsafe.org/content/FLPC2023P1',
          description: 'Current Florida Building Code for plumbing based on IPC 2021',
        },
        floridaCodeChanges: {
          title: 'FL Building Code Changes: Mechanical and Plumbing, 2023',
          url: 'https://www.miamidade.gov/building/library/2023-fbc-mechanical-plumbing-code-changes.pdf',
          description: 'Miami-Dade specific changes to the 2023 Florida Building Code',
        },
        // Additional Technical References
        miamiBadePlumbingCodeChanges: {
          title: 'Miami-Dade County Building Code Administration',
          url: 'https://www.miamidade.gov/global/building/home.page',
          description: 'Miami-Dade County Building Department - local code enforcement',
        },
        wasdPermitChecklist: {
          title: 'WASD Permit Review Checklist',
          url: 'https://www.miamidae.gov/permits/library/checklists/wasd-review.pdf',
          description: 'Official checklist for WASD permit reviews and requirements',
        },
        // Contact Information
        wasdContact: {
          title: 'WASD Engineering Division Contact',
          address: 'Miami-Dade Water & Sewer Department, PO BOX 330316, MIAMI, FL 33233-0316',
          phone: '305-665-7477',
          office: 'Water and Sewer Douglas Office, 3071 SW 38th Ave, Miami, FL 33146',
          description: 'Official contact for technical questions and plan submissions',
        },
      },
      developerNotes: {
        codeReferences: [
          'Miami-Dade County Code Chapter 32 - Primary regulatory authority',
          'Florida Building Code Plumbing (2023) - Technical standards based on IPC 2021',
          'WASD Design & Construction Standards - Local implementation requirements',
          'Miami-Dade specific amendments to Florida Building Code',
        ],
        keyRegulations: [
          'Chapter 32, Article V - Water and Sanitary Sewer Connection requirements',
          'Chapter 32, Article VI - WASD Billing Procedures',
          'WASD Standard Details and Specifications for infrastructure',
          'Florida Building Code Chapter 6 - Water Supply and Distribution',
          'Florida Building Code Chapter 7 - Sanitary Drainage',
        ],
        implementationGuide:
          'Developers should reference Miami-Dade County Code Chapter 32 as primary authority, supplemented by Florida Building Code for technical standards, and WASD Design Standards for specific construction requirements.',
      },
    })
  } catch (error) {
    if (isDev) {
      console.error(`=== DIRECT PDF ANALYSIS ERROR ===`)
      console.error(`Error type: ${error?.constructor?.name}`)
      console.error(`Error message: ${error instanceof Error ? error.message : 'Unknown'}`)
      if (error instanceof Error && error.stack) {
        console.error(`Error stack: ${error.stack}`)
      }
      console.error(`=== ERROR END ===`)
    }

    return NextResponse.json(
      {
        error: 'Direct PDF analysis failed',
        details: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}

// Enhanced parsing function
function parseAnalysisResponse(analysisText: string): {
  overallCompliance: string
  summary: string
  projectInformation: string
  planTypeAndScope: string
  codeComplianceAssessment: string
  requiredCorrections: string
  permitRecommendation: string
} {
  const extractSection = (text: string, patterns: string[], endPatterns?: string[]): string => {
    for (const pattern of patterns) {
      let regex: RegExp

      if (endPatterns) {
        const endPattern = endPatterns.join('|')
        regex = new RegExp(
          `###?\\s*\\d*\\.?\\s*${pattern}[:\\s]*([\\s\\S]*?)(?=###?\\s*\\d*\\.?\\s*(?:${endPattern})|$)`,
          'i',
        )
      } else {
        regex = new RegExp(`###?\\s*\\d*\\.?\\s*${pattern}[:\\s]*([\\s\\S]*?)(?=###?\\s*\\d*\\.?|$)`, 'i')
      }

      const match = text.match(regex)
      if (match && match[1].trim()) {
        return match[1].trim()
      }
    }
    return ''
  }

  // Extract sections
  const projectInfo = extractSection(
    analysisText,
    ['PROJECT INFORMATION', 'Project Information'],
    ['PLAN TYPE', 'Plan Type', 'CODE COMPLIANCE', 'Code Compliance'],
  )

  const planTypeScope = extractSection(
    analysisText,
    ['PLAN TYPE', 'Plan Type'],
    ['CODE COMPLIANCE', 'Code Compliance', 'REQUIRED CORRECTIONS', 'Required Corrections'],
  )

  const codeCompliance = extractSection(
    analysisText,
    ['CODE COMPLIANCE', 'Code Compliance'],
    ['REQUIRED CORRECTIONS', 'Required Corrections', 'PERMIT RECOMMENDATION', 'Permit Recommendation'],
  )

  const corrections = extractSection(
    analysisText,
    ['REQUIRED CORRECTIONS', 'Required Corrections'],
    ['PERMIT RECOMMENDATION', 'Permit Recommendation'],
  )

  const recommendation = extractSection(analysisText, ['PERMIT RECOMMENDATION', 'Permit Recommendation'])

  // Determine overall compliance more accurately
  let overallCompliance = 'NEEDS_REVIEW'
  const recommendationLower = recommendation.toLowerCase()
  const correctionsLower = corrections.toLowerCase()
  const fullTextLower = analysisText.toLowerCase()

  // Look for approval indicators
  if (recommendationLower.includes('approve') && !recommendationLower.includes('conditional')) {
    overallCompliance = 'PASS'
  } else if (recommendationLower.includes('conditional') || recommendationLower.includes('minor')) {
    overallCompliance = 'NEEDS_REVIEW'
  } else if (
    recommendationLower.includes('reject') ||
    recommendationLower.includes('major deficiencies') ||
    correctionsLower.includes('major') ||
    fullTextLower.includes('non-compliant') ||
    fullTextLower.includes('does not meet')
  ) {
    overallCompliance = 'FAIL'
  }

  // Create summary from project info or first part of analysis
  const summary = projectInfo
    ? projectInfo.substring(0, 200) + (projectInfo.length > 200 ? '...' : '')
    : analysisText.substring(0, 300) + (analysisText.length > 300 ? '...' : '')

  return {
    overallCompliance,
    summary,
    projectInformation: projectInfo || 'Project information not found in the document.',
    planTypeAndScope: planTypeScope || 'Plan type and scope details not clearly identified.',
    codeComplianceAssessment: codeCompliance || 'Code compliance assessment not provided.',
    requiredCorrections: corrections || 'No specific corrections identified.',
    permitRecommendation: recommendation || 'Permit recommendation not clearly stated.',
  }
}
