'use client'

import { useState, useRef } from 'react'
import type { FC } from 'react'

import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { Upload, FileText, Download, Loader2, CheckCircle, AlertCircle, Code, Copy } from 'lucide-react'

import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/(landing)/components/ui/card'
import MarkdownRenderer from '@/components/ui/MarkdownRenderer'
import { useAuth } from '@/contexts/AuthContext'
import { storage, db } from '@/lib/firebase'
import { cn } from '@/lib/utils'

// Enhanced analysis result structure
interface AnalysisResult {
  success: boolean
  analysis: {
    overallCompliance: 'PASS' | 'FAIL' | 'NEEDS_REVIEW'
    summary: string
    projectInformation?: string
    planTypeAndScope?: string
    codeComplianceAssessment?: string
    requiredCorrections?: string
    permitRecommendation?: string
    fullAnalysisText?: string // Full OpenAI response
  }
  metadata: {
    analysisId: string
    fileName: string
    method: string
    model: string
    tokensUsed: number
    openaiFileId?: string
    analyzedAt: string
  }
}

const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DEBUG === 'true'

const FileUploadSection: FC = () => {
  const { user } = useAuth() || { user: { uid: 'dev-user-123' } }

  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [pdfDownloadUrl, setPdfDownloadUrl] = useState<string | null>(null)
  const [showFullResponse, setShowFullResponse] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (file: File): Promise<void> => {
    if (!user?.uid) {
      setError('Please log in to upload files')
      return
    }

    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file')
      return
    }

    try {
      setError(null)
      setSuccess(false)
      setIsProcessing(true)
      setIsAnalyzing(false)
      setAnalysisResult(null)
      setPdfDownloadUrl(null)
      setShowFullResponse(false)

      const timestamp = Date.now()
      const analysisId = `analysis_${timestamp}`

      if (isDev) {
        console.warn(`=== STARTING DIRECT PDF ANALYSIS ===`)
        console.warn(`File: ${file.name}`)
        console.warn(`Size: ${(file.size / 1024 / 1024).toFixed(2)} MB`)
        console.warn(`Analysis ID: ${analysisId}`)
        console.warn(`User ID: ${user.uid}`)
      }

      setIsAnalyzing(true)

      const formData = new FormData()
      formData.append('pdf', file)
      formData.append('fileName', file.name)
      formData.append('analysisId', analysisId)

      if (isDev) {
        console.warn('📤 Sending PDF to OpenAI for direct analysis...')
      }

      const analysisResponse = await fetch('/api/analyze-pdf-direct', {
        method: 'POST',
        body: formData,
      })

      if (isDev) {
        console.warn(`📥 Analysis response status: ${analysisResponse.status}`)
        console.warn(`📥 Response headers:`, Object.fromEntries(analysisResponse.headers.entries()))
      }

      if (!analysisResponse.ok) {
        const errorData = await analysisResponse.json()
        if (isDev) {
          console.error('❌ Analysis API error:', errorData)
        }
        throw new Error(errorData.details || errorData.error || 'Direct PDF analysis failed')
      }

      const analysisData: AnalysisResult = await analysisResponse.json()

      if (isDev) {
        console.warn('✅ Direct PDF analysis completed successfully!')
        console.warn('📊 Full Analysis Data:', analysisData)
        console.warn('🔍 Analysis Sections:', {
          projectInfo: analysisData.analysis.projectInformation?.substring(0, 100) + '...',
          planType: analysisData.analysis.planTypeAndScope?.substring(0, 100) + '...',
          compliance: analysisData.analysis.codeComplianceAssessment?.substring(0, 100) + '...',
          corrections: analysisData.analysis.requiredCorrections?.substring(0, 100) + '...',
          recommendation: analysisData.analysis.permitRecommendation?.substring(0, 100) + '...',
        })
        console.warn('📈 Metadata:', analysisData.metadata)
      }

      setAnalysisResult(analysisData)

      // Optional Firebase save for record keeping
      if (process.env.NEXT_PUBLIC_SAVE_TO_FIREBASE === 'true') {
        try {
          if (isDev) {
            console.warn('💾 Saving to Firebase for record keeping...')
          }

          const pdfStorageRef = ref(storage, `users/${user.uid}/analyses/${analysisId}/original.pdf`)
          const pdfUploadTask = uploadBytesResumable(pdfStorageRef, file)
          await pdfUploadTask
          const pdfUrl = await getDownloadURL(pdfUploadTask.snapshot.ref)
          setPdfDownloadUrl(pdfUrl)

          const docRef = await addDoc(collection(db, 'users', user.uid, 'analyses'), {
            analysisId,
            originalFileName: file.name,
            fileSize: file.size,
            pdfUrl,
            method: 'direct_pdf',
            analysisResult: analysisData.analysis,
            metadata: analysisData.metadata,
            createdAt: serverTimestamp(),
            status: 'completed',
          })

          if (isDev) {
            console.warn(`💾 Firebase record created: ${docRef.id}`)
          }
        } catch (firebaseError) {
          if (isDev) {
            console.warn('⚠️ Firebase save failed, but analysis succeeded:', firebaseError)
          }
        }
      }

      setSuccess(true)
    } catch (error) {
      if (isDev) {
        console.error('❌ Direct PDF analysis error:', error)
        console.error('❌ Error stack:', error instanceof Error ? error.stack : 'No stack trace')
      }
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsProcessing(false)
      setIsAnalyzing(false)

      if (isDev) {
        console.warn(`=== ANALYSIS COMPLETE ===`)
      }
    }
  }

  const handleDrop = (e: React.DragEvent): void => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileUpload(file)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0]
    if (file) handleFileUpload(file)
  }

  const copyToClipboard = (text: string): void => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        // Success - no console.log needed
      })
      .catch(() => {
        // Error handling could be added here if needed
      })
  }

  const formatJsonForDisplay = (obj: Record<string, unknown>): string => {
    return JSON.stringify(obj, null, 2)
  }

  return (
    <Card className="border-0 bg-white shadow-none">
      <CardHeader className="px-8 py-6">
        <CardTitle className="flex items-center gap-2 text-black">
          <Upload className="size-5" />
          Upload Water & Sewage Plans
          {isDev && (
            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-normal text-gray-700">DEV MODE</span>
          )}
        </CardTitle>
        <CardDescription className="text-gray-600">
          Upload PDF files for BuildComply WASD compliance validation and permit approval assessment
          {isDev && <span className="text-gray-600"> • Debug mode enabled</span>}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 px-8 pb-8">
        {/* Upload Area */}
        <div
          className={cn(
            'rounded-lg p-8 text-center transition-colors',
            isDragging ? 'bg-gray-100' : 'bg-gray-50 hover:bg-gray-100',
            (isProcessing || isAnalyzing) && 'pointer-events-none opacity-50',
          )}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}>
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-full bg-white p-4">
              {isProcessing || isAnalyzing ? (
                <Loader2 className="size-8 animate-spin text-gray-600" />
              ) : (
                <FileText className="size-8 text-gray-600" />
              )}
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium text-black">
                {isProcessing ? (
                  'Uploading permit document...'
                ) : isAnalyzing ? (
                  'Analyzing PDF directly with OpenAI...'
                ) : (
                  <>
                    <strong>Drop your permit PDF here, or browse</strong>
                  </>
                )}
              </p>
              {!isProcessing && !isAnalyzing && (
                <label className="mt-2 inline-block cursor-pointer text-black hover:text-gray-600">
                  <span className="underline">Browse Files</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileSelect}
                    disabled={isProcessing || isAnalyzing}
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2 rounded-lg bg-gray-100 p-4 text-black">
            <AlertCircle className="mt-0.5 size-4 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium">Analysis Failed</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Success */}
        {success && !isAnalyzing && (
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 p-4 text-black">
            <CheckCircle className="size-4" />
            <span className="text-sm">PDF analysis completed successfully!</span>
          </div>
        )}

        {/* Analysis in Progress */}
        {isAnalyzing && (
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 p-4 text-black">
            <Loader2 className="size-4 animate-spin" />
            <span className="text-sm">Analyzing with OpenAI's direct PDF processing...</span>
          </div>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-black">Comprehensive Permit Analysis</h3>
              {isDev && analysisResult.analysis.fullAnalysisText && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFullResponse(!showFullResponse)}
                  className="flex items-center gap-2 border-gray-300 bg-white text-black hover:bg-gray-100">
                  <Code className="size-4" />
                  {showFullResponse ? 'Hide' : 'Show'} Full Response
                </Button>
              )}
            </div>

            {/* Permit Status */}
            <div className="rounded-lg bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="font-medium text-black">
                  Permit Status: {analysisResult.analysis.overallCompliance}
                </span>
              </div>
              <MarkdownRenderer text={analysisResult.analysis.summary} />
            </div>

            {/* Dev Mode: Full Response */}
            {isDev && showFullResponse && analysisResult.analysis.fullAnalysisText && (
              <div className="rounded-lg bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-medium text-black">Full OpenAI Response (Dev Mode)</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(analysisResult.analysis.fullAnalysisText || '')}
                    className="flex items-center gap-1 text-gray-700 hover:bg-gray-200 hover:text-black">
                    <Copy className="size-3" />
                    Copy
                  </Button>
                </div>
                <div className="max-h-96 overflow-auto rounded bg-white p-3">
                  <pre className="font-mono text-xs whitespace-pre-wrap text-gray-800">
                    {analysisResult.analysis.fullAnalysisText}
                  </pre>
                </div>
              </div>
            )}

            {/* Dev Mode: Metadata */}
            {isDev && (
              <div className="rounded-lg bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-medium text-black">Analysis Metadata (Dev Mode)</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(formatJsonForDisplay(analysisResult.metadata))}
                    className="flex items-center gap-1 text-gray-700 hover:bg-gray-200 hover:text-black">
                    <Copy className="size-3" />
                    Copy JSON
                  </Button>
                </div>
                <div className="max-h-64 overflow-auto rounded bg-white p-3">
                  <pre className="font-mono text-xs whitespace-pre-wrap text-gray-800">
                    {formatJsonForDisplay(analysisResult.metadata)}
                  </pre>
                </div>
              </div>
            )}

            {/* Analysis Sections */}
            <div className="space-y-4">
              {analysisResult.analysis.projectInformation &&
                analysisResult.analysis.projectInformation !==
                  'Project information not clearly identified in the plans.' && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Project Information</h4>
                    <div className="text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.projectInformation} />
                    </div>
                  </div>
                )}

              {analysisResult.analysis.planTypeAndScope &&
                analysisResult.analysis.planTypeAndScope !== 'Plan type and scope details not available.' && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Plan Type and Scope</h4>
                    <div className="text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.planTypeAndScope} />
                    </div>
                  </div>
                )}

              {analysisResult.analysis.codeComplianceAssessment &&
                analysisResult.analysis.codeComplianceAssessment !== 'Code compliance assessment not provided.' && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Code Compliance Assessment</h4>
                    <div className="text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.codeComplianceAssessment} />
                    </div>
                  </div>
                )}

              {analysisResult.analysis.requiredCorrections &&
                analysisResult.analysis.requiredCorrections !== 'No specific corrections identified.' && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Required Corrections</h4>
                    <div className="text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.requiredCorrections} />
                    </div>
                  </div>
                )}

              {analysisResult.analysis.permitRecommendation &&
                analysisResult.analysis.permitRecommendation !== 'Permit recommendation not clearly stated.' && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Permit Recommendation</h4>
                    <div className="text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.permitRecommendation} />
                    </div>
                  </div>
                )}

              {/* Fallback: Show full analysis if sections are empty */}
              {(!analysisResult.analysis.projectInformation ||
                analysisResult.analysis.projectInformation ===
                  'Project information not clearly identified in the plans.') &&
                (!analysisResult.analysis.planTypeAndScope ||
                  analysisResult.analysis.planTypeAndScope === 'Plan type and scope details not available.') &&
                (!analysisResult.analysis.codeComplianceAssessment ||
                  analysisResult.analysis.codeComplianceAssessment === 'Code compliance assessment not provided.') &&
                analysisResult.analysis.fullAnalysisText && (
                  <div className="rounded-lg bg-white p-4">
                    <h4 className="mb-2 font-medium text-black">Complete Analysis</h4>
                    <div className="max-h-96 overflow-y-auto text-sm">
                      <MarkdownRenderer text={analysisResult.analysis.fullAnalysisText} />
                    </div>
                  </div>
                )}
            </div>

            {/* Analysis Metadata */}
            <div className="border-t border-gray-200 pt-3 text-xs text-gray-500">
              <p>Analysis completed using {analysisResult.metadata.model}</p>
              <p>
                Method: {analysisResult.metadata.method} • Tokens used: {analysisResult.metadata.tokensUsed}
                {isDev && ` • Analysis ID: ${analysisResult.metadata.analysisId}`}
              </p>
              {isDev && analysisResult.metadata.openaiFileId && (
                <p>OpenAI File ID: {analysisResult.metadata.openaiFileId}</p>
              )}
            </div>
          </div>
        )}

        {/* Development-only section to show PDF URL */}
        {isDev && pdfDownloadUrl && (
          <div className="flex items-center justify-between rounded-lg bg-white p-3">
            <div className="flex items-center gap-2">
              <FileText className="size-5 text-gray-600" />
              <div>
                <p className="text-sm font-medium text-black">Original PDF (Dev)</p>
                <p className="text-xs text-gray-600">Saved to Firebase Storage</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(pdfDownloadUrl)}
              className="border-gray-300 bg-white text-black hover:bg-gray-100">
              <Download className="mr-2 size-3" />
              View PDF
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default FileUploadSection
