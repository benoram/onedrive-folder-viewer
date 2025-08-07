import type { FolderNode as FolderNodeType } from '../../types/onedrive'

interface FolderNodeProps {
  folder: FolderNodeType
  onToggle: (folderId: string) => void
  onSelect: (folder: FolderNodeType) => void
  level: number
}

export const FolderNode = ({
  folder,
  onToggle,
  onSelect,
  level,
}: FolderNodeProps) => {
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggle(folder.id)
  }

  const handleSelect = () => {
    onSelect(folder)
  }

  return (
    <div>
      <div
        className="flex items-center py-1 px-2 hover:bg-gray-100 cursor-pointer rounded"
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={handleSelect}
      >
        <button
          onClick={handleToggle}
          className="mr-2 text-gray-500 hover:text-gray-700 w-4 h-4 flex items-center justify-center"
        >
          {folder.isLoading ? (
            <div className="animate-spin w-3 h-3 border-2 border-gray-300 border-t-gray-600 rounded-full" />
          ) : folder.children.length > 0 || !folder.isExpanded ? (
            folder.isExpanded ? (
              '▼'
            ) : (
              '▶'
            )
          ) : null}
        </button>
        <span className="mr-2">📁</span>
        <span className="text-gray-800 text-sm select-none">{folder.name}</span>
      </div>

      {folder.isExpanded && (
        <div>
          {folder.children.map((child) => (
            <FolderNode
              key={child.id}
              folder={child}
              onToggle={onToggle}
              onSelect={onSelect}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}
