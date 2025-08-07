import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { AccountInfo } from '@azure/msal-browser'
import { msalInstance } from '../services/authService'
import { GRAPH_SCOPES } from '../utils/constants'

interface AuthContextType {
  isAuthenticated: boolean
  account: AccountInfo | null
  loading: boolean
  login: () => Promise<void>
  logout: () => void
  getAccessToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextType | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [account, setAccount] = useState<AccountInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    
    const initialize = async () => {
      try {
        console.log('AuthContext: Initializing MSAL...')
        await msalInstance.initialize()
        console.log('AuthContext: MSAL initialized successfully')
        
        if (!mounted) return
        
        const accounts = msalInstance.getAllAccounts()
        console.log('AuthContext: Existing accounts:', accounts)
        
        if (accounts.length > 0) {
          setAccount(accounts[0])
          setIsAuthenticated(true)
          console.log('AuthContext: User already authenticated:', accounts[0])
        }
        setLoading(false)
      } catch (error) {
        console.error('AuthContext: MSAL initialization failed:', error)
        if (mounted) setLoading(false)
      }
    }

    initialize()
    
    return () => {
      mounted = false
    }
  }, [])

  const login = async () => {
    try {
      console.log('AuthContext: Starting login with scopes:', GRAPH_SCOPES)
      const response = await msalInstance.loginPopup({
        scopes: GRAPH_SCOPES,
      })
      console.log('AuthContext: Login successful:', response)
      setAccount(response.account)
      setIsAuthenticated(true)
      console.log('AuthContext: Authentication state set to true')
    } catch (error) {
      console.error('AuthContext: Login failed:', error)
    }
  }

  const logout = () => {
    msalInstance.logoutPopup()
    setAccount(null)
    setIsAuthenticated(false)
    console.log('AuthContext: User logged out')
  }

  const getAccessToken = async () => {
    if (!account) return null

    try {
      const response = await msalInstance.acquireTokenSilent({
        scopes: GRAPH_SCOPES,
        account,
      })
      return response.accessToken
    } catch (error) {
      console.error('AuthContext: Token acquisition failed:', error)
      return null
    }
  }

  const value = {
    isAuthenticated,
    account,
    loading,
    login,
    logout,
    getAccessToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}