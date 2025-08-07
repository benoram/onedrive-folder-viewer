export interface DriveItem {
  id: string
  name: string
  folder?: {
    childCount: number
  }
  parentReference?: {
    id: string
    path: string
  }
  webUrl?: string
  createdDateTime?: string
  lastModifiedDateTime?: string
}

export interface FolderNode {
  id: string
  name: string
  children: FolderNode[]
  isExpanded: boolean
  isLoading: boolean
  parentId?: string
}
