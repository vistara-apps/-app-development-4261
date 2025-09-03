import React from 'react'
import { Copy } from 'lucide-react'
import Button from './Button'

const CodePreview = ({ code, language = 'javascript' }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-400 uppercase tracking-wide">{language}</span>
        <Button variant="outline" size="sm" onClick={copyToClipboard}>
          <Copy className="w-3 h-3" />
        </Button>
      </div>
      <div className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden">
        <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}

export default CodePreview