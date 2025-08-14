'use client'

import { useState, useRef } from 'react'
import type { FC } from 'react'

import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { Upload, FileText, Download, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/(landing)/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { storage, db } from '@/lib/firebase'
import { cn } from '@/lib/utils'

interface ConvertedImage {
  pageNumber: number
  dataUrl: string
  blob: Blob
  downloadUrl?: string
}

interface AnalysisResult {
  analysis: {
    overallCompliance: string
    permitStatus?: string
    summary: string
    fullAnalysisText?: string
    projectInformation?: string
    planTypeAndScope?: string
    codeComplianceAssessment?: string
    requiredCorrections?: string
    permitRecommendation?: string
  }
  metadata: {
    model: string
    pagesAnalyzed: number
    tokensUsed: number
  }
}

const isDev = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DEBUG === 'true'

const LocalWorkerPdfConverterFinal: FC = () => {
  const { user } = useAuth()
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [convertedImages, setConvertedImages] = useState<ConvertedImage[]>([])
  const [pdfDownloadUrl, setPdfDownloadUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // Simple PDF to PNG conversion
  const convertPdfToImages = async (file: File): Promise<ConvertedImage[]> => {
    try {
      const pdfjs = await import('pdfjs-dist')
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js'

      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise
      const numPages = pdf.numPages
      const images: ConvertedImage[] = []

      if (isDev) {
        console.warn(`Converting ${numPages} pages to PNG...`)
      }

      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        const page = await pdf.getPage(pageNum)
        const viewport = page.getViewport({ scale: 4.0 })

        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')!
        canvas.width = viewport.width
        canvas.height = viewport.height

        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise

        const blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((blob) => resolve(blob!), 'image/png')
        })

        const dataUrl = canvas.toDataURL('image/png')

        images.push({
          pageNumber: pageNum,
          dataUrl,
          blob,
        })

        if (isDev) {
          console.warn(`Page ${pageNum} converted`)
        }
      }

      return images
    } catch (error) {
      if (isDev) {
        console.error('PDF conversion error:', error)
      }
      throw new Error(`PDF conversion failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const handleFileUpload = async (file: File): Promise<void> => {
    if (!user) {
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
      setConvertedImages([])
      setPdfDownloadUrl(null)

      const timestamp = Date.now()
      const analysisId = `analysis_${timestamp}`

      if (isDev) {
        console.warn(`Starting conversion: ${file.name}`)
      }

      // Convert PDF to PNG images
      const images = await convertPdfToImages(file)
      setConvertedImages(images)

      if (isDev) {
        console.warn(`Uploading to Firebase...`)
      }

      // Upload original PDF
      const pdfStorageRef = ref(storage, `users/${user.uid}/analyses/${analysisId}/original.pdf`)
      const pdfUploadTask = uploadBytesResumable(pdfStorageRef, file)
      await pdfUploadTask
      const pdfUrl = await getDownloadURL(pdfUploadTask.snapshot.ref)
      setPdfDownloadUrl(pdfUrl)

      // Upload converted images
      const imageUrls: string[] = []

      for (let i = 0; i < images.length; i++) {
        const image = images[i]
        const imageStorageRef = ref(storage, `users/${user.uid}/analyses/${analysisId}/page-${image.pageNumber}.png`)

        const imageUploadTask = uploadBytesResumable(imageStorageRef, image.blob)
        await imageUploadTask

        const imageUrl = await getDownloadURL(imageUploadTask.snapshot.ref)
        imageUrls.push(imageUrl)

        if (isDev) {
          console.warn(`Uploaded page ${image.pageNumber}: ${imageUrl}`)
        }

        // Update state with download URL
        setConvertedImages((prev) =>
          prev.map((img) => (img.pageNumber === image.pageNumber ? { ...img, downloadUrl: imageUrl } : img)),
        )
      }

      // Save record to Firestore
      const docRef = await addDoc(collection(db, 'users', user.uid, 'analyses'), {
        analysisId,
        originalFileName: file.name,
        fileSize: file.size,
        pdfUrl,
        imageUrls,
        pagesConverted: images.length,
        totalImageSizeMB: images.reduce((sum, img) => sum + img.blob.size, 0) / 1024 / 1024,
        conversionScale: 4.0,
        imageFormat: 'PNG',
        createdAt: serverTimestamp(),
        status: 'completed',
      })

      if (isDev) {
        console.warn(`Starting analysis with imageUrls:`, imageUrls)
        console.warn(`Testing first image URL directly:`)

        // Test the first URL directly
        try {
          const testResponse = await fetch(imageUrls[0])
          console.warn(`Direct fetch test: ${testResponse.ok ? 'SUCCESS' : 'FAILED'} (${testResponse.status})`)
          if (testResponse.ok) {
            console.warn(`Image size: ${testResponse.headers.get('content-length')} bytes`)
            console.warn(`Content type: ${testResponse.headers.get('content-type')}`)
          }
        } catch (testError) {
          console.error('Direct fetch test failed:', testError)
        }
      }

      setIsAnalyzing(true)

      // Simple API call - no retries, no delays
      try {
        const analysisResponse = await fetch('/api/analyze-water-sewage', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            imageUrls,
            analysisId,
            fileName: file.name,
          }),
        })

        if (isDev) {
          console.warn(`Analysis API response status: ${analysisResponse.status}`)
        }

        if (!analysisResponse.ok) {
          const errorData = await analysisResponse.json()
          if (isDev) {
            console.error('Analysis API error:', errorData)
          }
          throw new Error(errorData.details || errorData.error || 'Analysis API failed')
        }

        const analysisData = await analysisResponse.json()

        if (isDev) {
          console.warn('Analysis completed successfully!')
          console.warn('Analysis result:', analysisData)
        }

        setAnalysisResult(analysisData)

        // Update Firestore with analysis results
        await addDoc(collection(db, 'users', user.uid, 'analyses', docRef.id, 'analysis'), {
          ...analysisData.analysis,
          metadata: analysisData.metadata,
          createdAt: serverTimestamp(),
        })

        setSuccess(true)
      } catch (analysisError) {
        if (isDev) {
          console.error('Analysis failed:', analysisError)
        }
        setError(`Analysis failed: ${analysisError instanceof Error ? analysisError.message : 'Unknown error'}`)
      } finally {
        setIsAnalyzing(false)
      }
    } catch (error) {
      if (isDev) {
        console.error('Upload error:', error)
      }
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsProcessing(false)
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

  const downloadImage = (image: ConvertedImage): void => {
    const link = document.createElement('a')
    link.href = image.dataUrl
    link.download = `page-${image.pageNumber}.png`
    link.click()
  }

  const openFullSize = (image: ConvertedImage): void => {
    const newWindow = window.open()
    if (newWindow) {
      newWindow.document.write(`
        <html>
          <head><title>Page ${image.pageNumber} - Full Size</title></head>
          <body style="margin:0; background:#f0f0f0; display:flex; justify-content:center; align-items:center; min-height:100vh;">
            <img src="${image.dataUrl}" style="max-width:100%; max-height:100%; object-fit:contain;" alt="Page ${image.pageNumber}">
          </body>
        </html>
      `)
    }
  }

  return (
    <Card className="rounded-2xl shadow-none">
      <CardHeader className="px-8 py-6">
        <CardTitle className="flex items-center gap-2">
          <Upload className="size-5" />
          Upload Water & Sewage Plans
        </CardTitle>
        <CardDescription>
          Upload PDF files containing water and sewage plans for BuildComply WASD compliance validation and permit
          approval assessment
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 px-8 pb-8">
        {/* Upload Area */}
        <div
          className={cn(
            'rounded-lg border-2 border-dashed p-8 text-center transition-colors',
            isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50',
            isProcessing && 'pointer-events-none opacity-50',
            isAnalyzing && 'pointer-events-none opacity-50',
          )}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}>
          <div className="flex flex-col items-center gap-4">
            <div className="bg-muted rounded-full p-4">
              {isProcessing || isAnalyzing ? (
                <Loader2 className="text-muted-foreground size-8 animate-spin" />
              ) : (
                <FileText className="text-muted-foreground size-8" />
              )}
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium">
                {isProcessing ? (
                  'Converting permit documents to ultra high quality PNG...'
                ) : isAnalyzing ? (
                  'Analyzing permit compliance with AI Vision API...'
                ) : (
                  <>
                    <strong>Drop your permit PDF here, or browse</strong>
                  </>
                )}
              </p>
              {!isProcessing && !isAnalyzing && (
                <label className="text-primary mt-2 inline-block cursor-pointer hover:underline">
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
              <p className="text-muted-foreground text-sm">
                Permit PDF files only • High resolution scanning • Professional permit analysis
              </p>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle className="mt-0.5 size-4 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium">Conversion Failed</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Success */}
        {success && !isAnalyzing && (
          <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
            <CheckCircle className="size-4" />
            <span className="text-sm">PDF converted and analyzed successfully!</span>
          </div>
        )}

        {/* Analysis in Progress */}
        {isAnalyzing && (
          <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-700">
            <Loader2 className="size-4 animate-spin" />
            <span className="text-sm">Analyzing with AI Vision API...</span>
          </div>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-4">
            <h3 className="font-medium">Comprehensive Permit Analysis</h3>

            {/* Permit Status */}
            <div
              className={cn(
                'rounded-lg border p-4',
                analysisResult.analysis.overallCompliance === 'PASS' && 'border-green-200 bg-green-50',
                analysisResult.analysis.overallCompliance === 'FAIL' && 'border-red-200 bg-red-50',
                analysisResult.analysis.overallCompliance === 'NEEDS_REVIEW' && 'border-yellow-200 bg-yellow-50',
              )}>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-lg">
                  {analysisResult.analysis.overallCompliance === 'PASS' && '✓'}
                  {analysisResult.analysis.overallCompliance === 'FAIL' && '✗'}
                  {analysisResult.analysis.overallCompliance === 'NEEDS_REVIEW' && '!'}
                </span>
                <span className="font-medium">
                  Permit Status: {analysisResult.analysis.permitStatus || analysisResult.analysis.overallCompliance}
                </span>
              </div>
              <p className="text-sm">{analysisResult.analysis.summary}</p>
            </div>

            {/* Full Analysis Text for Debugging */}
            {isDev && analysisResult.analysis.fullAnalysisText && (
              <div className="rounded-lg border border-gray-300 bg-gray-100 p-4">
                <h4 className="mb-2 font-medium">Full Analysis (Dev)</h4>
                <pre className="max-full overflow-auto text-xs whitespace-pre-wrap">
                  {analysisResult.analysis.fullAnalysisText}
                </pre>
              </div>
            )}

            {/* Analysis Sections */}
            <div className="space-y-4">
              {/* Project Information */}
              {analysisResult.analysis.projectInformation &&
                analysisResult.analysis.projectInformation !== 'Analysis completed - see full text for details' && (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <h4 className="mb-2 font-medium">Project Information</h4>
                    <div className="text-sm whitespace-pre-wrap">{analysisResult.analysis.projectInformation}</div>
                  </div>
                )}

              {/* Plan Type and Scope */}
              {analysisResult.analysis.planTypeAndScope &&
                analysisResult.analysis.planTypeAndScope !== 'Plan type and scope analysis not available.' && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                    <h4 className="mb-2 font-medium">Plan Type and Scope</h4>
                    <div className="text-sm whitespace-pre-wrap">{analysisResult.analysis.planTypeAndScope}</div>
                  </div>
                )}

              {/* Code Compliance Assessment */}
              {analysisResult.analysis.codeComplianceAssessment &&
                analysisResult.analysis.codeComplianceAssessment !== 'Code compliance assessment not provided.' && (
                  <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
                    <h4 className="mb-2 font-medium">Code Compliance Assessment</h4>
                    <div className="text-sm whitespace-pre-wrap">
                      {analysisResult.analysis.codeComplianceAssessment}
                    </div>
                  </div>
                )}

              {/* Required Corrections */}
              {analysisResult.analysis.requiredCorrections &&
                analysisResult.analysis.requiredCorrections !== 'No specific corrections identified.' && (
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <h4 className="mb-2 font-medium">Required Corrections</h4>
                    <div className="text-sm whitespace-pre-wrap">{analysisResult.analysis.requiredCorrections}</div>
                  </div>
                )}

              {/* Permit Recommendation */}
              {analysisResult.analysis.permitRecommendation &&
                analysisResult.analysis.permitRecommendation !== 'Permit recommendation not clearly stated.' && (
                  <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                    <h4 className="mb-2 font-medium">Permit Recommendation</h4>
                    <div className="text-sm whitespace-pre-wrap">{analysisResult.analysis.permitRecommendation}</div>
                  </div>
                )}

              {/* Show full analysis if no sections were parsed */}
              {(!analysisResult.analysis.projectInformation ||
                analysisResult.analysis.projectInformation ===
                  'Project information not clearly identified in the plans.') &&
                (!analysisResult.analysis.permitRecommendation ||
                  analysisResult.analysis.permitRecommendation === 'Permit recommendation not clearly stated.') && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                    <h4 className="mb-2 font-medium">Complete Analysis</h4>
                    <div className="max-h-96 overflow-y-auto text-sm whitespace-pre-wrap">
                      {analysisResult.analysis.fullAnalysisText}
                    </div>
                  </div>
                )}
            </div>

            {/* Analysis Metadata */}
            <div className="border-t pt-3 text-xs text-gray-500">
              <p>Analysis completed using {analysisResult.metadata.model}</p>
              <p>
                Pages analyzed: {analysisResult.metadata.pagesAnalyzed} • Tokens used:{' '}
                {analysisResult.metadata.tokensUsed}
              </p>
            </div>
          </div>
        )}

        {/* Results - Only show in development */}
        {isDev && (pdfDownloadUrl || convertedImages.length > 0) && (
          <div className="space-y-4">
            <h3 className="font-medium">Conversion Results (Dev Only)</h3>

            {/* PDF */}
            {pdfDownloadUrl && (
              <div className="flex items-center justify-between rounded-lg border bg-blue-50 p-3">
                <div className="flex items-center gap-2">
                  <FileText className="size-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Original PDF</p>
                    <p className="text-xs text-gray-600">Saved to Firebase Storage</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => window.open(pdfDownloadUrl)}>
                  View PDF
                </Button>
              </div>
            )}

            {/* Images */}
            {convertedImages.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Ultra High Quality PNG Images ({convertedImages.length} pages)</p>
                  <p className="text-xs text-gray-500">
                    Total: {(convertedImages.reduce((sum, img) => sum + img.blob.size, 0) / 1024 / 1024).toFixed(1)}MB
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {convertedImages.map((image) => (
                    <div key={image.pageNumber} className="rounded-lg border bg-white p-3">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-medium">Page {image.pageNumber}</span>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => downloadImage(image)} title="Download PNG">
                            <Download className="size-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="group relative cursor-pointer" onClick={() => openFullSize(image)}>
                        <img
                          src={image.dataUrl}
                          alt={`Page ${image.pageNumber}`}
                          className="h-48 w-full rounded border bg-gray-50 object-contain transition-transform group-hover:scale-105"
                        />
                        <div className="bg-opacity-0 group-hover:bg-opacity-10 absolute inset-0 flex items-center justify-center rounded bg-black transition-all">
                          <span className="text-sm font-medium text-white opacity-0 group-hover:opacity-100">
                            Click to view full size
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs">
                        {image.downloadUrl ? (
                          <span className="font-medium text-green-600">Saved to Firebase</span>
                        ) : (
                          <span className="text-gray-500">Uploading...</span>
                        )}
                        <span className="text-gray-500">{(image.blob.size / 1024 / 1024).toFixed(1)}MB</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default LocalWorkerPdfConverterFinal
