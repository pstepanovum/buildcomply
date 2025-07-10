//================================================================
// FIL: /app/api/analyze-permit/route.ts
//================================================================

import { NextRequest, NextResponse } from 'next/server'

import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    console.warn('=== PDF Analysis API Called ===')

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      console.error('❌ No file provided in request')
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    console.warn('📄 File received:', {
      name: file.name,
      type: file.type,
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    })

    if (file.type !== 'application/pdf') {
      console.error('❌ Invalid file type:', file.type)
      return NextResponse.json({ error: 'Only PDF files are supported' }, { status: 400 })
    }

    // Convert PDF to buffer for processing
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    console.warn('📊 PDF buffer created, size:', buffer.length, 'bytes')

    // Extract text from PDF
    const extractedText = await extractTextFromPDF(buffer)
    console.warn('📝 Text extraction result:', {
      textLength: extractedText.length,
      hasContent: extractedText.length > 0,
      preview: extractedText.substring(0, 200) + '...',
    })

    // Analyze with OpenAI using extracted text
    const analysis = await analyzeWithOpenAI(file.name, extractedText)

    console.warn('✅ Analysis completed:', {
      compliance: analysis.compliance,
      issueCount: analysis.statistics.criticalCount + analysis.statistics.warningCount,
    })

    return NextResponse.json({
      success: true,
      analysis,
      fileName: file.name,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('💥 Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze permit: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 },
    )
  }
}

async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    console.warn('🔍 Starting PDF text extraction...')

    // Simple PDF text extraction using basic buffer analysis
    // This works for text-based PDFs without external dependencies
    const pdfString = buffer.toString('binary')

    // Extract text streams from PDF (basic method)
    const textMatches = pdfString.match(/stream[\s\S]*?endstream/g)
    let extractedText = ''

    if (textMatches) {
      console.warn(`📄 Found ${textMatches.length} PDF streams`)

      textMatches.forEach((stream, index) => {
        try {
          // Try to extract readable text from stream
          const streamContent = stream.replace(/^stream\s*/, '').replace(/\s*endstream$/, '')

          // Look for text objects in the stream
          const textObjects = streamContent.match(/\((.*?)\)/g)
          if (textObjects) {
            textObjects.forEach((textObj) => {
              const text = textObj.replace(/[()]/g, '')
              if (text.length > 1 && /[a-zA-Z0-9]/.test(text)) {
                extractedText += text + ' '
              }
            })
          }

          // Also look for text between BT and ET markers
          const btEtMatches = streamContent.match(/BT[\s\S]*?ET/g)
          if (btEtMatches) {
            btEtMatches.forEach((btEt) => {
              const textInBT = btEt.match(/\((.*?)\)/g)
              if (textInBT) {
                textInBT.forEach((t) => {
                  const cleanText = t.replace(/[()]/g, '')
                  if (cleanText.length > 1 && /[a-zA-Z0-9]/.test(cleanText)) {
                    extractedText += cleanText + ' '
                  }
                })
              }
            })
          }
        } catch (streamError) {
          if (streamError instanceof Error) {
            console.warn(`⚠️ Error processing stream ${index}:`, streamError.message)
          } else {
            console.warn(`⚠️ Error processing stream ${index}:`, streamError)
          }
        }
      })
    }

    // Clean up extracted text
    extractedText = extractedText
      .replace(/\s+/g, ' ')
      .replace(/[^\x20-\x7E\n]/g, '') // Remove non-printable characters
      .trim()

    if (extractedText.length === 0) {
      console.warn('⚠️ No text content extracted using basic method')

      // Try to extract metadata and object information
      const metadataMatches = pdfString.match(/\/Title\s*\((.*?)\)/)
      const subjectMatches = pdfString.match(/\/Subject\s*\((.*?)\)/)
      const creatorMatches = pdfString.match(/\/Creator\s*\((.*?)\)/)

      let metadata = 'PDF Metadata Analysis:\n'
      if (metadataMatches) metadata += `Title: ${metadataMatches[1]}\n`
      if (subjectMatches) metadata += `Subject: ${subjectMatches[1]}\n`
      if (creatorMatches) metadata += `Creator: ${creatorMatches[1]}\n`

      // Look for common electrical terms in the raw PDF
      const electricalTerms = [
        'circuit',
        'panel',
        'outlet',
        'switch',
        'electrical',
        'power',
        'voltage',
        'amp',
        'wire',
        'ground',
      ]
      const foundTerms = electricalTerms.filter((term) => pdfString.toLowerCase().includes(term))

      if (foundTerms.length > 0) {
        metadata += `Electrical terms found: ${foundTerms.join(', ')}\n`
      }

      extractedText =
        metadata +
        '\n' +
        `This appears to be an image-based electrical drawing PDF (${Math.round(buffer.length / 1024)}KB). ` +
        `While text extraction was limited, the file contains electrical drawing data that requires visual analysis.`
    }

    console.warn('📊 PDF extraction result:', {
      textLength: extractedText.length,
      preview: extractedText.substring(0, 200) + '...',
      method: 'basic_buffer_analysis',
    })

    return extractedText
  } catch (error) {
    console.error('❌ PDF text extraction failed:', error)

    return (
      `PDF file received (${Math.round(buffer.length / 1024)}KB) but text extraction failed. ` +
      `This is likely an image-based electrical drawing that requires visual analysis by a qualified inspector. ` +
      `The file appears to be a valid PDF format.`
    )
  }
}

interface OpenAIAnalysisResult {
  compliance: 'passed' | 'failed' | 'review_required'
  summary: string
  issues: Array<{
    type: 'critical' | 'warning'
    code: string
    message: string
    location: string
    recommendation: string
  }>
  statistics: {
    criticalCount: number
    warningCount: number
  }
}

async function analyzeWithOpenAI(fileName: string, extractedText: string): Promise<OpenAIAnalysisResult> {
  console.warn('🤖 Starting OpenAI analysis...')

  // Check if we have a valid API key
  if (
    !process.env.OPENAI_API_KEY ||
    process.env.OPENAI_API_KEY.startsWith('sk_test_') ||
    process.env.OPENAI_API_KEY === 'your_openai_api_key_here'
  ) {
    console.warn('⚠️ No valid OpenAI API key found')
    throw new Error('OpenAI API key not configured. Please add a valid API key to analyze electrical plans.')
  }

  const systemPrompt = `
You are an expert electrical code inspector analyzing electrical permit plans for NEC (National Electrical Code) compliance.

Analyze the provided electrical plan text content and check for:

1. **Circuit Loading** - Circuits shouldn't exceed 80% capacity (NEC 210.19)
2. **GFCI Protection** - Required in kitchens, bathrooms, garages, basements (NEC 210.8)
3. **AFCI Protection** - Required for bedroom circuits (NEC 210.12)
4. **Outlet Spacing** - Max 12ft spacing along walls (NEC 210.52)
5. **Dedicated Circuits** - Required for major appliances
6. **Panel Requirements** - Proper labeling and load calculations
7. **Grounding** - Proper grounding and bonding (NEC 250)
8. **Service Entrance** - Proper sizing and installation (NEC 230)
9. **Branch Circuit Protection** - Proper breaker sizing (NEC 240)

Look for specific electrical components, circuit numbers, amperage ratings, outlet locations, and equipment specifications in the text.

Respond in JSON format only:
{
  "compliance": "passed" | "failed" | "review_required",
  "summary": "Detailed analysis based on the electrical plan content",
  "issues": [
    {
      "type": "critical" | "warning",
      "code": "Specific NEC section",
      "message": "Specific issue found in the plan",
      "location": "Specific location mentioned in the plan",
      "recommendation": "Specific action to take"
    }
  ],
  "statistics": {
    "criticalCount": number,
    "warningCount": number
  }
}
`

  try {
    console.warn('📤 Sending request to OpenAI...')

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Analyze this electrical plan for NEC compliance:
          
Filename: ${fileName}

Plan Content:
${extractedText || 'No text content extracted from PDF. This may be an image-based electrical drawing that requires visual analysis.'}

Please provide a detailed analysis based on the available information.`,
        },
      ],
      max_tokens: 2000,
      temperature: 0.1,
    })

    console.warn('📥 Received response from OpenAI')

    const response = completion.choices[0]?.message?.content

    if (!response) {
      throw new Error('No response from OpenAI')
    }

    console.warn('🔍 Parsing OpenAI response...')

    try {
      // Try to parse JSON response
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        console.warn('✅ Successfully parsed JSON response')
        return parsed
      }
      throw new Error('No JSON found in response')
    } catch (parseError) {
      console.error('❌ JSON parsing failed:', parseError)
      console.warn('📝 Raw response:', response)

      // Create structured response from text
      return createStructuredResponse(response, extractedText.length > 0)
    }
  } catch (error) {
    console.error('💥 OpenAI analysis failed:', error)
    throw new Error(`AI analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

function createStructuredResponse(responseText: string, hadTextContent: boolean): OpenAIAnalysisResult {
  console.warn('🛠️ Creating structured response from text')

  // Analyze the response text for indicators
  const lowerResponse = responseText.toLowerCase()
  const hasCriticalIssues =
    lowerResponse.includes('critical') ||
    lowerResponse.includes('violation') ||
    lowerResponse.includes('must') ||
    lowerResponse.includes('required') ||
    lowerResponse.includes('fail')

  const hasWarnings =
    lowerResponse.includes('warning') ||
    lowerResponse.includes('recommend') ||
    lowerResponse.includes('should') ||
    lowerResponse.includes('consider')

  const compliance = hasCriticalIssues ? 'failed' : hasWarnings ? 'review_required' : 'passed'

  return {
    compliance,
    summary: hadTextContent
      ? `Analysis based on extracted plan content: ${responseText.substring(0, 300)}...`
      : `Limited analysis - PDF appears to be image-based. ${responseText.substring(0, 200)}...`,
    issues: [
      {
        type: hasCriticalIssues ? 'critical' : 'warning',
        code: 'General Analysis',
        message: hadTextContent
          ? 'Analysis completed based on extracted text content'
          : 'PDF appears to be image-based - manual review recommended',
        location: 'Based on available plan data',
        recommendation: hadTextContent
          ? 'Review the detailed findings in the full analysis'
          : 'Have a licensed electrician review the visual electrical drawings',
      },
    ],
    statistics: {
      criticalCount: hasCriticalIssues ? 1 : 0,
      warningCount: hasWarnings ? 1 : 0,
    },
  }
}

// Export the runtime config to handle file uploads
export const runtime = 'nodejs'
