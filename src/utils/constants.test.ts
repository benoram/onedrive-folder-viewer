import { MSAL_CONFIG, GRAPH_SCOPES, GRAPH_ENDPOINTS } from './constants'

describe('Constants', () => {
  it('should have correct MSAL config structure', () => {
    expect(MSAL_CONFIG.auth.authority).toBe(
      'https://login.microsoftonline.com/common'
    )
    expect(MSAL_CONFIG.cache.cacheLocation).toBe('sessionStorage')
  })

  it('should have correct graph scopes', () => {
    expect(GRAPH_SCOPES).toEqual(['Files.Read', 'Files.Read.All'])
  })

  it('should have correct graph endpoints', () => {
    expect(GRAPH_ENDPOINTS.ROOT_FOLDER).toBe('/me/drive/root/children')
    expect(GRAPH_ENDPOINTS.FOLDER_CHILDREN('test-id')).toBe(
      '/me/drive/items/test-id/children'
    )
  })
})
