import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import type { Task } from '@/types'
import { formatDate } from '@/utils/formatters'

interface UpcomingTasksProps {
  tasks: Task[]
}

export const UpcomingTasks = ({ tasks }: UpcomingTasksProps) => (
  <Card>
    <CardContent>
      <Typography variant="h6" mb={2}>
        Upcoming tasks
      </Typography>
      <Stack spacing={2}>
        {tasks.map((task) => (
          <Stack key={task.id} spacing={0.5}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography fontWeight={600}>{task.title}</Typography>
              <Chip label={task.priority} color={task.priority === 'critical' ? 'error' : 'info'} size="small" />
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Due {formatDate(task.dueDate)} · {task.assignee.name}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </CardContent>
  </Card>
)
