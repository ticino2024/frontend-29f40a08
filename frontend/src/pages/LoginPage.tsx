import { Box, Link, Typography } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { LoginForm } from '@/components/forms/LoginForm'
import { useAuth } from '@/hooks/useAuth'

export const LoginPage = () => {
  const { login, status, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectPath = (location.state as { from?: Location })?.from?.pathname ?? '/'

  const handleSubmit = async (values: { email: string; password: string }) => {
    await login(values)
    navigate(redirectPath, { replace: true })
  }

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={2}
      sx={{ background: 'linear-gradient(135deg, #dbeafe, #fce7f3)' }}
    >
      <Box maxWidth={420} width="100%">
        <LoginForm onSubmit={handleSubmit} loading={status === 'loading'} error={error} />
        <Typography mt={2} textAlign="center">
          Need an account?{' '}
          <Link component="button" type="button" onClick={() => navigate('/signup')} underline="hover">
            Create one
          </Link>
        </Typography>
      </Box>
    </Box>
  )
}
