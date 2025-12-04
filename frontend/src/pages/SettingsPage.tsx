import { Button, Card, CardContent, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { useAuth } from '@/hooks/useAuth'

interface FormValues {
  name: string
  email: string
  notifications: boolean
}

export const SettingsPage = () => {
  const { user, updateProfile } = useAuth()
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      notifications: true,
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 400))
    updateProfile({ name: values.name, email: values.email })
  })

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Settings</Typography>
      <Card>
        <CardContent>
          <Stack component="form" spacing={2} onSubmit={onSubmit}>
            <TextField label="Name" {...register('name')} />
            <TextField label="Email" type="email" {...register('email')} />
            <FormControlLabel
              control={
                <Controller
                  name="notifications"
                  control={control}
                  render={({ field }) => <Switch {...field} checked={field.value} />}
                />
              }
              label="Send me alerts"
            />
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Save changes
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
