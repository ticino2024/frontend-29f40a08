import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from '../LoginForm'

describe('LoginForm', () => {
  it('submits email and password', async () => {
    const user = userEvent.setup()
    type SubmitHandler = (values: { email: string; password: string }) => Promise<void>
    const handleSubmit = jest
      .fn(async (_values: { email: string; password: string }) => Promise.resolve())
      .mockName('handleSubmit') as jest.MockedFunction<SubmitHandler>

    render(<LoginForm onSubmit={handleSubmit} />)

    await user.type(screen.getByLabelText(/email/i), 'demo@example.com')
    await user.type(screen.getByLabelText(/password/i), 'secret123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(handleSubmit).toHaveBeenCalled()
  })
})
