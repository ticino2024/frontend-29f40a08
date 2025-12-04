import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, 'Add your full name'),
  email: z.string().email('Use a valid email'),
  password: z.string().min(6, 'At least 6 characters'),
  teamCode: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface SignupFormProps {
  onSubmit: (values: FormValues) => Promise<void>
  loading?: boolean
  error?: string | null
}

export const SignupForm = ({ onSubmit, loading, error }: SignupFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', teamCode: '' },
  })

  return (
    <Card>
      <CardContent>
        <Stack spacing={3} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box>
            <Typography variant="h5">Create account</Typography>
            <Typography color="text.secondary">Invite your team and start shipping</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Full name"
            {...register('name')}
            error={Boolean(errors.name)}
            helperText={errors.name?.message}
          />
          <TextField
            label="Work email"
            type="email"
            {...register('email')}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            {...register('password')}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
          />
          <TextField label="Team code" {...register('teamCode')} helperText="Optional - auto join your workspace" />
          <Button type="submit" variant="contained" size="large" disabled={loading}>
            {loading ? 'Creating...' : 'Create account'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}
