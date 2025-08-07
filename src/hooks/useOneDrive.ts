import { useState, useEffect, useCallback } from 'react'
import { OneDriveService } from '../services/oneDriveService'
import type { DriveItem, FolderNode } from '../types/onedrive'
import { useAuth } from '../contexts/AuthContext'

export const useOneDrive = () => {
  const [folders, setFolders] = useState<FolderNode[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { getAccessToken, isAuthenticated } = useAuth()

  const transformToFolderNode = (
    item: DriveItem,
    parentId?: string
  ): FolderNode => ({
    id: item.id,
    name: item.name,
    children: [],
    isExpanded: false,
    isLoading: false,
    parentId,
  })

  const loadRootFolders = useCallback(async () => {
    if (!isAuthenticated) {
      console.log('Not authenticated, skipping folder load')
      return
    }

    try {
      console.log('Loading root folders...')
      setLoading(true)
      setError(null)

      const token = await getAccessToken()
      console.log('Got access token:', token ? 'SUCCESS' : 'FAILED')
      if (!token) throw new Error('No access token available')

      const service = new OneDriveService(token)
      const rootItems = await service.getRootFolders()
      console.log('Root items from API:', rootItems)
      
      const rootNodes = rootItems.map((item) => transformToFolderNode(item))
      console.log('Transformed folder nodes:', rootNodes)

      setFolders(rootNodes)
    } catch (err) {
      console.error('Error loading root folders:', err)
      setError(err instanceof Error ? err.message : 'Failed to load folders')
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, getAccessToken])

  const loadFolderChildren = async (folderId: string) => {
    try {
      const token = await getAccessToken()
      if (!token) throw new Error('No access token available')

      const service = new OneDriveService(token)
      const childItems = await service.getFolderChildren(folderId)
      const childNodes = childItems.map((item) =>
        transformToFolderNode(item, folderId)
      )

      setFolders((prevFolders) => {
        const updateFolder = (nodes: FolderNode[]): FolderNode[] => {
          return nodes.map((node) => {
            if (node.id === folderId) {
              return {
                ...node,
                children: childNodes,
                isExpanded: true,
                isLoading: false,
              }
            }
            return {
              ...node,
              children: updateFolder(node.children),
            }
          })
        }
        return updateFolder(prevFolders)
      })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load folder children'
      )
    }
  }

  const toggleFolder = async (folderId: string) => {
    setFolders((prevFolders) => {
      const updateFolder = (nodes: FolderNode[]): FolderNode[] => {
        return nodes.map((node) => {
          if (node.id === folderId) {
            if (!node.isExpanded && node.children.length === 0) {
              loadFolderChildren(folderId)
              return { ...node, isLoading: true }
            }
            return { ...node, isExpanded: !node.isExpanded }
          }
          return {
            ...node,
            children: updateFolder(node.children),
          }
        })
      }
      return updateFolder(prevFolders)
    })
  }

  useEffect(() => {
    console.log('useOneDrive: Authentication state changed to:', isAuthenticated)
    if (isAuthenticated) {
      console.log('useOneDrive: Triggering loadRootFolders')
      loadRootFolders()
    }
  }, [isAuthenticated, loadRootFolders])

  return {
    folders,
    loading,
    error,
    toggleFolder,
    refreshFolders: loadRootFolders,
  }
}
