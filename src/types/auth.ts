import type { AccountInfo } from '@azure/msal-browser'

export interface AuthContextType {
  isAuthenticated: boolean
  login: () => void
  logout: () => void
  account: AccountInfo | null
  loading: boolean
}
