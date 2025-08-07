export const MSAL_CONFIG = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID || '',
    authority: 'https://login.microsoftonline.com/common',
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: 'sessionStorage' as const,
    storeAuthStateInCookie: false,
  },
}

export const GRAPH_SCOPES = ['Files.Read', 'Files.Read.All']

export const GRAPH_ENDPOINTS = {
  ROOT_FOLDER: '/me/drive/root/children',
  FOLDER_CHILDREN: (itemId: string) => `/me/drive/items/${itemId}/children`,
} as const
