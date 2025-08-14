import React, { JSX } from 'react'

interface MarkdownRendererProps {
  text: string
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ text }) => {
  if (!text) return null

  // Split text into lines for processing
  const lines = text.split('\n')
  const elements = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Skip empty lines but add spacing
    if (line.trim() === '') {
      elements.push(<div key={`empty-${i}`} className="h-2" />)
      continue
    }

    // Headers
    if (line.startsWith('### ')) {
      const headerText = line.substring(4)
      elements.push(
        <h3 key={`h3-${headerText}-${i}`} className="mt-4 mb-2 text-lg font-semibold text-gray-900">
          {renderInlineMarkdown(headerText)}
        </h3>,
      )
    } else if (line.startsWith('## ')) {
      const headerText = line.substring(3)
      elements.push(
        <h2 key={`h2-${headerText}-${i}`} className="mt-6 mb-3 text-xl font-bold text-gray-900">
          {renderInlineMarkdown(headerText)}
        </h2>,
      )
    } else if (line.startsWith('# ')) {
      const headerText = line.substring(2)
      elements.push(
        <h1 key={`h1-${headerText}-${i}`} className="mt-6 mb-4 text-2xl font-bold text-gray-900">
          {renderInlineMarkdown(headerText)}
        </h1>,
      )
    }
    // List items
    else if (line.startsWith('- ')) {
      const listText = line.substring(2)
      elements.push(
        <div key={`list-${listText}-${i}`} className="mb-1 flex items-start gap-2">
          <span className="leading-relaxed text-gray-700">{renderInlineMarkdown(listText)}</span>
        </div>,
      )
    }
    // Regular paragraphs
    else {
      elements.push(
        <p key={`p-${line}-${i}`} className="mb-2 leading-relaxed text-gray-700">
          {renderInlineMarkdown(line)}
        </p>,
      )
    }
  }

  return <div className="space-y-1">{elements}</div>
}

// Function to handle inline markdown (bold, italic, etc.)
const renderInlineMarkdown = (text: string): (string | JSX.Element)[] => {
  if (!text) return ['']

  // Split by bold markers and process
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  // Generate a hash or unique identifier based on the full text to avoid index-based keys
  const textHash = text.replace(/\s+/g, '-').toLowerCase()

  return parts.map((part: string, _index: number) => {
    // Bold text
    if (part.startsWith('**') && part.endsWith('**')) {
      const boldText = part.slice(2, -2)
      // Use content + position in original text instead of array index
      const partPosition = text.indexOf(part)
      return (
        <strong key={`bold-${boldText}-${textHash}-${partPosition}`} className="font-semibold text-gray-900">
          {boldText}
        </strong>
      )
    }

    // Regular text - only return JSX elements, filter out strings in parent
    return part
  })
}

export default MarkdownRenderer
