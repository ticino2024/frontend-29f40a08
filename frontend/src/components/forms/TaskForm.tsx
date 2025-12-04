import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import type { Priority, TaskStatus } from '@/types'

const statusValues = ['backlog', 'todo', 'in_progress', 'review', 'done'] as const satisfies readonly TaskStatus[]
const priorityValues = ['low', 'medium', 'high', 'critical'] as const satisfies readonly Priority[]

const schema = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(5),
  status: z.enum(statusValues),
  priority: z.enum(priorityValues),
})

type FormValues = z.infer<typeof schema>

interface TaskFormProps {
  open: boolean
  defaultValues?: Partial<FormValues>
  onClose: () => void
  onSubmit: (values: FormValues) => Promise<void>
  loading?: boolean
}

export const TaskForm = ({ open, defaultValues, onClose, onSubmit, loading }: TaskFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', description: '', status: 'todo', priority: 'medium', ...defaultValues },
  })

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Create task</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Title"
            {...register('title')}
            error={Boolean(errors.title)}
            helperText={errors.title?.message}
          />
          <TextField
            label="Description"
            multiline
            rows={3}
            {...register('description')}
            error={Boolean(errors.description)}
            helperText={errors.description?.message}
          />
          <TextField select label="Status" {...register('status')}>
            {statusValues.map((status) => (
              <MenuItem key={status} value={status}>
                {status.replace('_', ' ')}
              </MenuItem>
            ))}
          </TextField>
          <TextField select label="Priority" {...register('priority')}>
            {priorityValues.map((priority) => (
              <MenuItem key={priority} value={priority}>
                {priority}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSubmit(onSubmit)} disabled={loading} variant="contained">
          {loading ? 'Saving...' : 'Save task'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
