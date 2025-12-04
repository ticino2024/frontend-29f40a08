import { render, screen } from '@testing-library/react'
import { AppErrorBoundary } from '../AppErrorBoundary'

const ProblemChild = () => {
  throw new Error('Boom')
}

describe('AppErrorBoundary', () => {
  it('renders fallback UI when child throws', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <AppErrorBoundary>
        <ProblemChild />
      </AppErrorBoundary>,
    )

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
    consoleError.mockRestore()
  })
})
