import { useAuth } from '../../contexts/AuthContext'

export const LogoutButton = () => {
  const { logout, account } = useAuth()

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600">
        Welcome, {account?.name || account?.username}
      </span>
      <button
        onClick={logout}
        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm"
      >
        Sign out
      </button>
    </div>
  )
}
