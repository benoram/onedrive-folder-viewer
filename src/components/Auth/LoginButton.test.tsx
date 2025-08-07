import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { LoginButton } from './LoginButton'
import { useAuth } from '../../hooks/useAuth'

vi.mock('../../hooks/useAuth')

const mockUseAuth = vi.mocked(useAuth)

describe('LoginButton', () => {
  it('renders sign in button when not loading', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      login: vi.fn(),
      logout: vi.fn(),
      account: null,
      loading: false,
      getAccessToken: vi.fn(),
    })

    render(<LoginButton />)
    expect(screen.getByText('Sign in to OneDrive')).toBeInTheDocument()
  })

  it('renders connecting text when loading', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      login: vi.fn(),
      logout: vi.fn(),
      account: null,
      loading: true,
      getAccessToken: vi.fn(),
    })

    render(<LoginButton />)
    expect(screen.getByText('Connecting...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
