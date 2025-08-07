import { Client } from '@microsoft/microsoft-graph-client'
import type { DriveItem } from '../types/onedrive'
import { GRAPH_ENDPOINTS } from '../utils/constants'

export class OneDriveService {
  private graphClient: Client

  constructor(accessToken: string) {
    this.graphClient = Client.init({
      authProvider: (done) => {
        done(null, accessToken)
      },
    })
  }

  async getRootFolders(): Promise<DriveItem[]> {
    try {
      const response = await this.graphClient
        .api(GRAPH_ENDPOINTS.ROOT_FOLDER)
        .filter('folder ne null')
        .get()

      return response.value || []
    } catch (error) {
      console.error('Error fetching root folders:', error)
      throw error
    }
  }

  async getFolderChildren(itemId: string): Promise<DriveItem[]> {
    try {
      const response = await this.graphClient
        .api(GRAPH_ENDPOINTS.FOLDER_CHILDREN(itemId))
        .filter('folder ne null')
        .get()

      return response.value || []
    } catch (error) {
      console.error('Error fetching folder children:', error)
      throw error
    }
  }
}
