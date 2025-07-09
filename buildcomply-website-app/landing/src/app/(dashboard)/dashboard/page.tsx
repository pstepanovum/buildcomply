//=======================================================
// FILE: (dashboard)/dashboard/page.tsx
//=======================================================

'use client';

import { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Download,
  Eye,
  MapPin,
  ChevronDown
} from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/(landing)/components/ui/card';
import { Progress } from '@/app/(landing)/components/ui/progress';
import { Badge } from '@/app/(landing)/components/ui/badge';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

import CreamContainer from '@/app/(dashboard)/componenets/layout/cream-container';
import { DashboardFAQ } from '@/app/(dashboard)/componenets/sections/faq';

type AnalysisResult = {
  fileName: string;
  permitType: string;
  status: string;
  compliance: 'passed' | 'failed' | 'review';
  issues: number;
  warnings: number;
  timestamp: string;
  summary: string;
  rejectionRisk: 'low' | 'medium' | 'high';
  details: Array<{
    type: 'error' | 'warning';
    message: string;
    location: string;
    code?: string;
  }>;
};

export default function DashboardPage() {
  const { userProfile } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [permitType, setPermitType] = useState<string>('');
  const [isPermitMenuOpen, setIsPermitMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Refs for dropdown positioning and click outside detection
  const permitMenuRef = useRef<HTMLDivElement>(null);
  const permitMenuButtonRef = useRef<HTMLButtonElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    const allowedTypes = ['application/pdf', 'application/vnd.autocad.dwg', 'image/vnd.dwg'];
    if (allowedTypes.includes(selectedFile.type) || selectedFile.name.toLowerCase().endsWith('.dwg')) {
      setFile(selectedFile);
      setAnalysisResult(null);
      setError(null);
    } else {
      setError('Please select a PDF or DWG file');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !permitType) {
      setError('Please select a file and permit type');
      return;
    }
    
    setIsAnalyzing(true);
    setProgress(0);
    setError(null);
    
    try {
      // Progress simulation for frontend only
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + Math.random() * 15, 90));
      }, 500);

      // Simulate analysis delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      clearInterval(progressInterval);

      // Mock result for frontend demonstration
      const mockResult: AnalysisResult = {
        fileName: file.name,
        permitType: permitType,
        status: 'completed',
        compliance: 'review',
        issues: 2,
        warnings: 1,
        timestamp: new Date().toISOString(),
        summary: 'Your water and sewage connection plans have been analyzed. Some compliance issues were found that may require attention before permit approval.',
        rejectionRisk: 'medium',
        details: [
          {
            type: 'error',
            message: 'Water line diameter does not meet minimum requirements for this connection type',
            location: 'Drawing Sheet 1, Detail A',
            code: 'WASD-101'
          },
          {
            type: 'error',
            message: 'Sewage connection slope exceeds maximum allowable grade',
            location: 'Drawing Sheet 2, Section B',
            code: 'WASD-205'
          },
          {
            type: 'warning',
            message: 'Consider adding additional cleanout access for maintenance',
            location: 'Drawing Sheet 1, Detail C'
          }
        ]
      };

      setProgress(100);
      setAnalysisResult(mockResult);
      
    } catch (error) {
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setPermitType('');
    setAnalysisResult(null);
    setProgress(0);
    setIsAnalyzing(false);
    setError(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        permitMenuRef.current && 
        !permitMenuRef.current.contains(event.target as Node) &&
        permitMenuButtonRef.current &&
        !permitMenuButtonRef.current.contains(event.target as Node)
      ) {
        setIsPermitMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPermitMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Get compliance status display
  const getComplianceDisplay = (compliance: string) => {
    switch (compliance) {
      case 'passed':
        return { text: 'APPROVED', color: 'green' };
      case 'failed':
        return { text: 'REJECTED', color: 'red' };
      case 'review':
        return { text: 'REVIEW REQUIRED', color: 'yellow' };
      default:
        return { text: 'PENDING', color: 'gray' };
    }
  };

  const getRejectionRiskDisplay = (risk: string) => {
    switch (risk) {
      case 'low':
        return { text: 'LOW RISK', color: 'green' };
      case 'medium':
        return { text: 'MEDIUM RISK', color: 'yellow' };
      case 'high':
        return { text: 'HIGH RISK', color: 'red' };
      default:
        return { text: 'UNKNOWN', color: 'gray' };
    }
  };

  const getPermitTypes = () => {
    // For now, only water and sewage
    return [
      { value: 'water-connection', label: 'Water Connection' },
      { value: 'sewage-connection', label: 'Sewage Connection' },
      { value: 'water-sewage-combo', label: 'Water & Sewage Combo' }
    ];
  };

  const getSelectedPermitLabel = () => {
    const selected = getPermitTypes().find(type => type.value === permitType);
    return selected ? selected.label : 'Select permit type for validation';
  };

  return (
    <>
      <CreamContainer className="via-muted to-muted/80" variant="bottom">
        <div className="max-w-[min(90%,900px)] pt-32 pb-16 mx-auto lg:pt-40">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-semibold tracking-tight mb-3">
              Permit Intelligence Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
              Upload your plans and get instant validation with rejection risk assessment
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-xs">
                {userProfile?.subscriptionTier?.toUpperCase() || 'FREE'} PLAN
              </Badge>
              <MapPin className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Miami-Dade County</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <Card className="mb-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-red-600">
                  <AlertCircle className="size-4" />
                  <span className="text-sm font-medium">{error}</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* File Upload Section */}
          {!analysisResult && (
            <Card className="mb-10 rounded-2xl border-border shadow-none">
              <CardHeader className="px-8 py-6">
                <CardTitle className="flex items-center gap-2">
                  <Upload className="size-5" />
                  Upload Permit Plans
                </CardTitle>
                <CardDescription>
                  Upload PDF or DWG files for compliance validation and rejection risk assessment
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="space-y-6">
                  {/* Permit Type Selection - Custom Dropdown */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Permit Type</label>
                    <div className="relative">
                      <Button
                        ref={permitMenuButtonRef}
                        variant="outline"
                        className="w-full justify-between h-10 px-3 text-left font-normal"
                        onClick={() => setIsPermitMenuOpen(!isPermitMenuOpen)}
                        aria-expanded={isPermitMenuOpen}
                        aria-haspopup="menu"
                      >
                        <span className={cn(
                          permitType ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {getSelectedPermitLabel()}
                        </span>
                        <ChevronDown 
                          className={cn(
                            "size-4 transition-transform duration-200",
                            isPermitMenuOpen ? "rotate-180" : ""
                          )} 
                        />
                      </Button>

                      {/* Dropdown Menu */}
                      <div
                        ref={permitMenuRef}
                        className={cn(
                          'absolute left-0 top-full mt-1 w-full bg-background border rounded-lg shadow-lg transition-all duration-200 ease-in-out origin-top z-50',
                          isPermitMenuOpen 
                            ? 'visible opacity-100 scale-100 translate-y-0' 
                            : 'invisible opacity-0 scale-95 -translate-y-2'
                        )}
                        role="menu"
                      >
                        <div className="p-1">
                          {getPermitTypes().map((type) => (
                            <button
                              key={type.value}
                              role="menuitem"
                              onClick={() => {
                                setPermitType(type.value);
                                setIsPermitMenuOpen(false);
                              }}
                              className={cn(
                                'w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors text-left',
                                permitType === type.value
                                  ? 'bg-accent text-accent-foreground'
                                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                              )}
                            >
                              {type.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* File Upload */}
                  {!file ? (
                    <div
                      className={cn(
                        'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
                        isDragging 
                          ? 'border-primary bg-primary/5' 
                          : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                      )}
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      onDragEnter={() => setIsDragging(true)}
                      onDragLeave={() => setIsDragging(false)}
                    >
                      <div className="flex flex-col items-center gap-4">
                        <div className="bg-muted rounded-full p-4">
                          <FileText className="size-8 text-muted-foreground" />
                        </div>
                        <div className="space-y-2">
                          <p className="text-lg font-medium">
                            Drop your PDF or DWG file here, or{' '}
                            <label className="text-primary cursor-pointer hover:underline">
                              browse
                              <input
                                type="file"
                                accept=".pdf,.dwg"
                                className="hidden"
                                onChange={(e) => {
                                  const selectedFile = e.target.files?.[0];
                                  if (selectedFile) handleFileSelect(selectedFile);
                                }}
                              />
                            </label>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            PDF or DWG files up to 50MB
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                        <FileText className="size-6 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(file.size / 1024 / 1024).toFixed(2)} MB • {getSelectedPermitLabel()}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={resetAnalysis}>
                          Remove
                        </Button>
                      </div>

                      {isAnalyzing ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Validating permit...</span>
                            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            Checking against WASD requirements and assessing rejection risk
                          </p>
                        </div>
                      ) : (
                        <Button 
                          onClick={handleAnalyze} 
                          className="w-full" 
                          disabled={isAnalyzing || !permitType}
                        >
                          <CheckCircle2 className="mr-2 size-4" />
                          Validate Permit
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="space-y-8">
              {/* Results Header */}
              <Card className="rounded-2xl border-border shadow-none">
                <CardHeader className="px-8 py-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="size-5 text-green-600" />
                        Validation Complete
                      </CardTitle>
                      <CardDescription>
                        {analysisResult.fileName} • {getSelectedPermitLabel()}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 size-4" />
                        View Report
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 size-4" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" onClick={resetAnalysis}>
                        New Analysis
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Compliance Status */}
                    <div className={cn(
                      "text-center p-4 rounded-lg border",
                      getComplianceDisplay(analysisResult.compliance).color === 'green' && "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800",
                      getComplianceDisplay(analysisResult.compliance).color === 'red' && "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800",
                      getComplianceDisplay(analysisResult.compliance).color === 'yellow' && "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800"
                    )}>
                      <div className={cn(
                        "text-lg font-bold",
                        getComplianceDisplay(analysisResult.compliance).color === 'green' && "text-green-600",
                        getComplianceDisplay(analysisResult.compliance).color === 'red' && "text-red-600",
                        getComplianceDisplay(analysisResult.compliance).color === 'yellow' && "text-yellow-600"
                      )}>
                        {getComplianceDisplay(analysisResult.compliance).text}
                      </div>
                      <div className="text-sm text-muted-foreground">Status</div>
                    </div>

                    {/* Rejection Risk */}
                    <div className={cn(
                      "text-center p-4 rounded-lg border",
                      getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'green' && "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800",
                      getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'red' && "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800",
                      getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'yellow' && "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800"
                    )}>
                      <div className={cn(
                        "text-lg font-bold",
                        getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'green' && "text-green-600",
                        getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'red' && "text-red-600",
                        getRejectionRiskDisplay(analysisResult.rejectionRisk).color === 'yellow' && "text-yellow-600"
                      )}>
                        {getRejectionRiskDisplay(analysisResult.rejectionRisk).text}
                      </div>
                      <div className="text-sm text-muted-foreground">Rejection Risk</div>
                    </div>

                    {/* Critical Issues */}
                    <div className="text-center p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="text-2xl font-bold text-red-600">{analysisResult.issues}</div>
                      <div className="text-sm text-muted-foreground">Critical Issues</div>
                    </div>

                    {/* Warnings */}
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <div className="text-2xl font-bold text-yellow-600">{analysisResult.warnings}</div>
                      <div className="text-sm text-muted-foreground">Warnings</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Summary */}
              <Card className="rounded-2xl border-border shadow-none">
                <CardHeader className="px-8 py-6">
                  <CardTitle>Validation Summary</CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <p className="text-muted-foreground leading-relaxed">
                    {analysisResult.summary}
                  </p>
                </CardContent>
              </Card>

              {/* Issues and Warnings */}
              {analysisResult.details.length > 0 && (
                <Card className="rounded-2xl border-border shadow-none">
                  <CardHeader className="px-8 py-6">
                    <CardTitle>Issues & Recommendations</CardTitle>
                    <CardDescription>
                      Detailed findings to prevent permit rejection
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="px-8 pb-8">
                    <div className="space-y-4">
                      {analysisResult.details.map((detail, index) => (
                        <div key={index} className="flex gap-3 p-4 border border-border rounded-lg">
                          {detail.type === 'error' ? (
                            <AlertCircle className="size-5 text-red-600 shrink-0 mt-0.5" />
                          ) : (
                            <AlertCircle className="size-5 text-yellow-600 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge 
                                variant={detail.type === 'error' ? 'destructive' : 'secondary'}
                                className="text-xs"
                              >
                                {detail.type === 'error' ? 'Critical' : 'Warning'}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {detail.location}
                              </span>
                              {detail.code && (
                                <Badge variant="outline" className="text-xs">
                                  {detail.code}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm">{detail.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          <DashboardFAQ />
        </div>
      </CreamContainer>
    </>
  );
}