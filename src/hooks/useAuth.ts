import { useState, useEffect } from 'react'
import type { AccountInfo } from '@azure/msal-browser'
import { msalInstance } from '../services/authService'
import { GRAPH_SCOPES } from '../utils/constants'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [account, setAccount] = useState<AccountInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    
    const initialize = async () => {
      try {
        console.log('Initializing MSAL...')
        await msalInstance.initialize()
        console.log('MSAL initialized successfully')
        
        if (!mounted) return
        
        const accounts = msalInstance.getAllAccounts()
        console.log('Existing accounts:', accounts)
        
        if (accounts.length > 0) {
          setAccount(accounts[0])
          setIsAuthenticated(true)
          console.log('User already authenticated:', accounts[0])
        }
        setLoading(false)
      } catch (error) {
        console.error('MSAL initialization failed:', error)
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
      console.log('Starting login with scopes:', GRAPH_SCOPES)
      const response = await msalInstance.loginPopup({
        scopes: GRAPH_SCOPES,
      })
      console.log('Login successful:', response)
      setAccount(response.account)
      setIsAuthenticated(true)
      console.log('Authentication state set to true')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const logout = () => {
    msalInstance.logoutPopup()
    setAccount(null)
    setIsAuthenticated(false)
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
      console.error('Token acquisition failed:', error)
      return null
    }
  }

  return {
    isAuthenticated,
    account,
    loading,
    login,
    logout,
    getAccessToken,
  }
}
