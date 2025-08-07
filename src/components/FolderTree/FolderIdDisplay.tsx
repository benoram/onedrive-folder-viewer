import { useState } from 'react'
import type { FolderNode } from '../../types/onedrive'

interface FolderIdDisplayProps {
  folder: FolderNode | null
  onClose: () => void
}

export const FolderIdDisplay = ({ folder, onClose }: FolderIdDisplayProps) => {
  const [copied, setCopied] = useState(false)

  if (!folder) return null

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(folder.id)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Folder Details
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Folder Name
            </label>
            <div className="text-gray-900 font-medium">{folder.name}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Folder ID
            </label>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-gray-100 p-2 rounded text-xs break-all">
                {folder.id}
              </code>
              <button
                onClick={copyToClipboard}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  copied
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
