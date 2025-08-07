import { useState } from 'react'
import { useOneDrive } from '../../hooks/useOneDrive'
import { FolderNode } from './FolderNode'
import { FolderIdDisplay } from './FolderIdDisplay'
import type { FolderNode as FolderNodeType } from '../../types/onedrive'

export const FolderTree = () => {
  console.log('FolderTree component rendered')
  const { folders, loading, error, toggleFolder } = useOneDrive()
  const [selectedFolder, setSelectedFolder] = useState<FolderNodeType | null>(
    null
  )
  
  console.log('FolderTree state - folders:', folders, 'loading:', loading, 'error:', error)

  const handleFolderSelect = (folder: FolderNodeType) => {
    setSelectedFolder(folder)
  }

  const handleCloseModal = () => {
    setSelectedFolder(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-onedrive-blue rounded-full" />
        <span className="ml-3 text-gray-600">Loading folders...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-2">❌ Error loading folders</div>
        <div className="text-gray-600 text-sm">{error}</div>
      </div>
    )
  }

  if (folders.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-2">📂 No folders found</div>
        <div className="text-gray-400 text-sm">
          Your OneDrive doesn't contain any folders.
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-900">
        OneDrive Folders
      </h2>
      <div className="space-y-1 max-h-96 overflow-y-auto">
        {folders.map((folder) => (
          <FolderNode
            key={folder.id}
            folder={folder}
            onToggle={toggleFolder}
            onSelect={handleFolderSelect}
            level={0}
          />
        ))}
      </div>

      <FolderIdDisplay folder={selectedFolder} onClose={handleCloseModal} />
    </div>
  )
}
