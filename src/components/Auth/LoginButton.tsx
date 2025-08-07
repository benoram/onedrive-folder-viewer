import { useAuth } from '../../contexts/AuthContext'

export const LoginButton = () => {
  const { login, loading } = useAuth()

  return (
    <button
      onClick={login}
      disabled={loading}
      className="bg-onedrive-blue hover:bg-onedrive-dark text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
    >
      {loading ? 'Connecting...' : 'Sign in to OneDrive'}
    </button>
  )
}
