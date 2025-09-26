import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { ThemeProvider } from '@/lib/theme'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    button: ({ children, onClick, ...props }: any) => (
      <button onClick={onClick} {...props}>
        {children}
      </button>
    ),
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}))

// Wrapper component to provide theme context
const ThemeWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider>{children}</ThemeProvider>
)

describe('ThemeToggle Component', () => {
  it('renders theme toggle button', () => {
    render(
      <ThemeWrapper>
        <ThemeToggle />
      </ThemeWrapper>
    )

    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(
      <ThemeWrapper>
        <ThemeToggle />
      </ThemeWrapper>
    )

    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toHaveAttribute('aria-label', 'Toggle theme')
  })

  it('toggles theme when clicked', () => {
    // Mock localStorage
    const localStorageMock = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
      clear: jest.fn(),
    }
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
    })

    render(
      <ThemeWrapper>
        <ThemeToggle />
      </ThemeWrapper>
    )

    const button = screen.getByRole('button', { name: /toggle theme/i })
    fireEvent.click(button)

    // Verify localStorage was called
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  it('applies correct CSS classes', () => {
    render(
      <ThemeWrapper>
        <ThemeToggle />
      </ThemeWrapper>
    )

    const button = screen.getByRole('button', { name: /toggle theme/i })

    // Check for base CSS classes
    expect(button).toHaveClass('relative')
    expect(button).toHaveClass('inline-flex')
    expect(button).toHaveClass('rounded-2xl')
  })
})