import { Box, Link, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { SignupForm } from '@/components/forms/SignupForm'
import { useAuth } from '@/hooks/useAuth'

export const SignupPage = () => {
  const { signup, status, error } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (values: { name: string; email: string; password: string; teamCode?: string }) => {
    await signup(values)
    navigate('/', { replace: true })
  }

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={2}
      sx={{ background: 'linear-gradient(135deg, #ede9fe, #dbeafe)' }}
    >
      <Box maxWidth={520} width="100%">
        <SignupForm onSubmit={handleSubmit} loading={status === 'loading'} error={error} />
        <Typography mt={2} textAlign="center">
          Already have an account?{' '}
          <Link component="button" type="button" onClick={() => navigate('/login')} underline="hover">
            Sign in
          </Link>
        </Typography>
      </Box>
    </Box>
  )
}
