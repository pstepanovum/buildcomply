'use client'

import { useState, useEffect } from 'react'
import type { FC } from 'react'

import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { FileText, Loader2, AlertCircle, Eye } from 'lucide-react'

import CreamContainer from '@/app/(dashboard)/components/layout/cream-container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { db } from '@/lib/firebase'

interface AnalysisData {
  id: string
  originalFileName?: string
  createdAt?: {
    seconds: number
  }
  analysisResult?: {
    overallCompliance?: string
    summary?: string
    projectInformation?: string
    planTypeAndScope?: string
    codeComplianceAssessment?: string
    requiredCorrections?: string
    permitRecommendation?: string
    fullAnalysisText?: string
  }
}

const HistoryPage: FC = () => {
  const { user } = useAuth()
  const [analyses, setAnalyses] = useState<AnalysisData[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedAnalysis, setExpandedAnalysis] = useState<string | null>(null)

  useEffect(() => {
    if (!user?.uid) {
      setLoading(false)
      return
    }

    const analysesRef = collection(db, 'users', user.uid, 'analyses')
    const q = query(analysesRef, orderBy('createdAt', 'desc'))

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const analysesData: AnalysisData[] = []
        snapshot.forEach((doc) => {
          analysesData.push({
            id: doc.id,
            ...doc.data(),
          } as AnalysisData)
        })
        setAnalyses(analysesData)
        setLoading(false)
      },
      (error) => {
        console.error('Error fetching analyses:', error)
        setLoading(false)
      },
    )

    return () => unsubscribe()
  }, [user?.uid])

  const formatDate = (timestamp?: { seconds: number }): string => {
    if (!timestamp || !timestamp.seconds) return 'Unknown date'
    const date = new Date(timestamp.seconds * 1000)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const toggleExpanded = (analysisId: string): void => {
    setExpandedAnalysis(expandedAnalysis === analysisId ? null : analysisId)
  }

  if (loading) {
    return (
      <CreamContainer className="via-muted to-muted/80" variant="bottom">
        <div className="mx-auto max-w-[min(90%,1200px)] pt-32 pb-16 lg:pt-40">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="size-8 animate-spin text-gray-600" />
            <span className="ml-2 text-gray-600">Loading...</span>
          </div>
        </div>
      </CreamContainer>
    )
  }

  if (!user) {
    return (
      <CreamContainer className="via-muted to-muted/80" variant="bottom">
        <div className="mx-auto max-w-[min(90%,1200px)] pt-32 pb-16 lg:pt-40">
          <div className="py-20 text-center">
            <AlertCircle className="mx-auto mb-4 size-12 text-gray-400" />
            <h2 className="mb-2 text-xl font-medium text-black">Please log in</h2>
            <p className="text-gray-600">You need to be logged in to view your history.</p>
          </div>
        </div>
      </CreamContainer>
    )
  }

  return (
    <CreamContainer className="via-muted to-muted/80" variant="bottom">
      <div className="mx-auto max-w-[min(90%,1200px)] pt-32 pb-16 lg:pt-40">
        <div className="mb-10">
          <h1 className="mb-2 text-3xl font-bold text-black">Analysis History</h1>
          <p className="text-gray-600">Your previous analyses</p>
        </div>

        {analyses.length === 0 ? (
          <Card className="border-0 bg-white shadow-none">
            <CardContent className="p-8 text-center">
              <FileText className="mx-auto mb-4 size-12 text-gray-400" />
              <h3 className="mb-2 text-lg font-medium text-black">No analyses yet</h3>
              <p className="text-gray-600">Upload your first PDF to get started.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {analyses.map((analysis) => (
              <Card key={analysis.id} className="border-0 bg-white shadow-none">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg font-medium text-black">
                      <FileText className="size-5" />
                      {analysis.originalFileName || 'Unknown file'}
                      {analysis.analysisResult?.overallCompliance && (
                        <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-normal text-black">
                          {analysis.analysisResult.overallCompliance}
                        </span>
                      )}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleExpanded(analysis.id)}
                      className="ml-4 text-gray-600 hover:bg-gray-100 hover:text-black">
                      <Eye className="size-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Date: {formatDate(analysis.createdAt)}</p>
                    {analysis.analysisResult?.summary && (
                      <p className="text-sm text-gray-700">{analysis.analysisResult.summary}</p>
                    )}
                  </div>

                  {/* Expanded Analysis Details */}
                  {expandedAnalysis === analysis.id && analysis.analysisResult && (
                    <div className="mt-4 space-y-4 border-t border-gray-100 pt-4">
                      {analysis.analysisResult.projectInformation &&
                        analysis.analysisResult.projectInformation !==
                          'Project information not clearly identified in the plans.' && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Project Information</h4>
                            <div className="text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.projectInformation}
                            </div>
                          </div>
                        )}

                      {analysis.analysisResult.planTypeAndScope &&
                        analysis.analysisResult.planTypeAndScope !== 'Plan type and scope details not available.' && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Plan Type and Scope</h4>
                            <div className="text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.planTypeAndScope}
                            </div>
                          </div>
                        )}

                      {analysis.analysisResult.codeComplianceAssessment &&
                        analysis.analysisResult.codeComplianceAssessment !==
                          'Code compliance assessment not provided.' && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Code Compliance Assessment</h4>
                            <div className="text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.codeComplianceAssessment}
                            </div>
                          </div>
                        )}

                      {analysis.analysisResult.requiredCorrections &&
                        analysis.analysisResult.requiredCorrections !== 'No specific corrections identified.' && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Required Corrections</h4>
                            <div className="text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.requiredCorrections}
                            </div>
                          </div>
                        )}

                      {analysis.analysisResult.permitRecommendation &&
                        analysis.analysisResult.permitRecommendation !==
                          'Permit recommendation not clearly stated.' && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Permit Recommendation</h4>
                            <div className="text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.permitRecommendation}
                            </div>
                          </div>
                        )}

                      {/* Fallback for full analysis */}
                      {analysis.analysisResult.fullAnalysisText &&
                        (!analysis.analysisResult.projectInformation ||
                          analysis.analysisResult.projectInformation ===
                            'Project information not clearly identified in the plans.') && (
                          <div className="rounded-lg bg-white p-4">
                            <h4 className="mb-2 font-medium text-black">Complete Analysis</h4>
                            <div className="max-h-96 overflow-y-auto text-sm whitespace-pre-wrap text-gray-700">
                              {analysis.analysisResult.fullAnalysisText}
                            </div>
                          </div>
                        )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </CreamContainer>
  )
}

export default HistoryPage
