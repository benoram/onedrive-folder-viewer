import { MsalProvider } from '@azure/msal-react'
import { msalInstance } from './services/authService'
import { Layout } from './components/Layout/Layout'
import { FolderTree } from './components/FolderTree/FolderTree'
import { AuthProvider, useAuth } from './contexts/AuthContext'

function AppContent() {
  const { isAuthenticated, loading } = useAuth()
  
  console.log('AppContent render - isAuthenticated:', isAuthenticated, 'loading:', loading)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-onedrive-blue rounded-full" />
        <span className="ml-3 text-gray-600">Initializing...</span>
      </div>
    )
  }

  return (
    <Layout>
      {isAuthenticated ? (
        <FolderTree />
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-6">📁</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            OneDrive Folder Explorer
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Sign in to your Microsoft account to browse your OneDrive folders
            and view their unique IDs.
          </p>
        </div>
      )}
    </Layout>
  )
}

function App() {
  return (
    <MsalProvider instance={msalInstance}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </MsalProvider>
  )
}

export default App
