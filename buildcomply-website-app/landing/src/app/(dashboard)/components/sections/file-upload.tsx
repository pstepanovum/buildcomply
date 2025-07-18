//=======================================================
// FILE: (dashboard)/components/sections/file-upload.tsx
//=======================================================

'use client'

import { useState } from 'react'
import type { FC } from 'react'

import { Upload, FileText } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/(landing)/components/ui/card'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  onFileSelect?: (file: File) => void
  onFileDrop?: (file: File) => void
  acceptedTypes?: string
  maxSize?: string
  className?: string
}

const FileUpload: FC<FileUploadProps> = ({
  onFileSelect,
  onFileDrop,
  acceptedTypes = '.pdf,.dwg',
  maxSize = '50MB',
  className,
}) => {
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (e: React.DragEvent): void => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && onFileDrop) {
      onFileDrop(droppedFile)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && onFileSelect) {
      onFileSelect(selectedFile)
    }
  }

  return (
    <Card className={cn('border-border rounded-2xl shadow-none', className)}>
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
        <div
          className={cn(
            'rounded-lg border-2 border-dashed p-8 text-center transition-colors',
            isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50',
          )}
          onDrop={handleDrop}
          onDragOver={(e): void => e.preventDefault()}
          onDragEnter={(): void => setIsDragging(true)}
          onDragLeave={(): void => setIsDragging(false)}>
          <div className="flex flex-col items-center gap-4">
            <div className="bg-muted rounded-full p-4">
              <FileText className="text-muted-foreground size-8" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium">
                Drop your PDF or DWG file here, or{' '}
                <label className="text-primary cursor-pointer hover:underline">
                  browse
                  <input type="file" accept={acceptedTypes} className="hidden" onChange={handleFileSelect} />
                </label>
              </p>
              <p className="text-muted-foreground text-sm">PDF or DWG files up to {maxSize}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default FileUpload
