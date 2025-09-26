import { render, screen, fireEvent } from '@testing-library/react'
import { Projects } from '@/components/sections/projects'

// Mock the projects data
jest.mock('@/data/projects', () => ({
  projects: [
    {
      id: '1',
      title: 'Test Project 1',
      description: 'A test project description',
      image: '/test-image.jpg',
      demoUrl: 'https://demo1.com',
      githubUrl: 'https://github.com/test/project1',
      tags: ['React', 'TypeScript'],
      featured: true,
      year: 2024,
      status: 'completed',
    },
    {
      id: '2',
      title: 'Test Project 2',
      description: 'Another test project description',
      image: '/test-image2.jpg',
      demoUrl: 'https://demo2.com',
      githubUrl: 'https://github.com/test/project2',
      tags: ['Vue.js', 'JavaScript'],
      featured: false,
      year: 2023,
      status: 'completed',
    },
  ],
}))

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

describe('Projects Component', () => {
  it('renders projects section with correct title', () => {
    render(<Projects />)

    expect(screen.getByText('Featured Projects')).toBeInTheDocument()
    expect(screen.getByText('A showcase of my recent work and personal projects')).toBeInTheDocument()
  })

  it('displays all projects initially', () => {
    render(<Projects />)

    expect(screen.getByText('Test Project 1')).toBeInTheDocument()
    expect(screen.getByText('Test Project 2')).toBeInTheDocument()
  })

  it('filters projects by search term', () => {
    render(<Projects />)

    const searchInput = screen.getByPlaceholderText('Search projects...')
    fireEvent.change(searchInput, { target: { value: 'Test Project 1' } })

    expect(screen.getByText('Test Project 1')).toBeInTheDocument()
    expect(screen.queryByText('Test Project 2')).not.toBeInTheDocument()
  })

  it('filters projects by tag', () => {
    render(<Projects />)

    const reactButton = screen.getByText('React')
    fireEvent.click(reactButton)

    expect(screen.getByText('Test Project 1')).toBeInTheDocument()
    expect(screen.queryByText('Test Project 2')).not.toBeInTheDocument()
  })

  it('shows no results message when no projects match filter', () => {
    render(<Projects />)

    const searchInput = screen.getByPlaceholderText('Search projects...')
    fireEvent.change(searchInput, { target: { value: 'nonexistent project' } })

    expect(screen.getByText('No projects found matching your criteria.')).toBeInTheDocument()
  })

  it('clears filters when clear button is clicked', () => {
    render(<Projects />)

    // Apply a filter
    const searchInput = screen.getByPlaceholderText('Search projects...')
    fireEvent.change(searchInput, { target: { value: 'Test Project 1' } })

    // Clear filters
    const clearButton = screen.getByText('Clear Filters')
    fireEvent.click(clearButton)

    // Both projects should be visible again
    expect(screen.getByText('Test Project 1')).toBeInTheDocument()
    expect(screen.getByText('Test Project 2')).toBeInTheDocument()
  })

  it('displays project links correctly', () => {
    render(<Projects />)

    // Check for demo and code links
    expect(screen.getByText('Live Demo')).toBeInTheDocument()
    expect(screen.getByText('Code')).toBeInTheDocument()
  })

  it('displays project tags', () => {
    render(<Projects />)

    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Vue.js')).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
  })
})