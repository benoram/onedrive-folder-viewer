import { useAuth } from '../../contexts/AuthContext'
import { LoginButton } from '../Auth/LoginButton'
import { LogoutButton } from '../Auth/LogoutButton'

export const Header = () => {
  const { isAuthenticated } = useAuth()

  return (
    <header className="bg-white shadow-sm border-b px-6 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-2xl">📁</div>
          <h1 className="text-xl font-semibold text-gray-900">
            OneDrive Folder Explorer
          </h1>
        </div>
        {isAuthenticated ? <LogoutButton /> : <LoginButton />}
      </div>
    </header>
  )
}
