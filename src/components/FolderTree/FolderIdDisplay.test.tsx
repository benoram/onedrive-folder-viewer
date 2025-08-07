import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import { FolderIdDisplay } from './FolderIdDisplay'
import { FolderNode } from '../../types/onedrive'

describe('FolderIdDisplay', () => {
  const mockFolder: FolderNode = {
    id: 'test-folder-id-123',
    name: 'Test Folder',
    children: [],
    isExpanded: false,
    isLoading: false,
  }

  const mockOnClose = vi.fn()

  beforeEach(() => {
    mockOnClose.mockClear()
  })

  it('does not render when folder is null', () => {
    render(<FolderIdDisplay folder={null} onClose={mockOnClose} />)
    expect(screen.queryByText('Folder Details')).not.toBeInTheDocument()
  })

  it('renders folder details when folder is provided', () => {
    render(<FolderIdDisplay folder={mockFolder} onClose={mockOnClose} />)

    expect(screen.getByText('Folder Details')).toBeInTheDocument()
    expect(screen.getByText('Test Folder')).toBeInTheDocument()
    expect(screen.getByText('test-folder-id-123')).toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    render(<FolderIdDisplay folder={mockFolder} onClose={mockOnClose} />)

    fireEvent.click(screen.getByText('×'))
    expect(mockOnClose).toHaveBeenCalled()
  })
})
