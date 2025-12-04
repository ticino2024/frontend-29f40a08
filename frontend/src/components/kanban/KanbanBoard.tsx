import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import type { BoardData, Task } from '@/types'
import { priorityColorMap, formatDate } from '@/utils/formatters'

interface KanbanBoardProps {
  columns: BoardData['columns']
  tasks: BoardData['tasks']
  onTaskMove: (taskId: string, targetColumnId: string) => void
}

export const KanbanBoard = ({ columns, tasks, onTaskMove }: KanbanBoardProps) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: '1fr',
        md: 'repeat(2, 1fr)',
        lg: `repeat(${Math.min(columns.length, 4)}, minmax(0, 1fr))`,
      },
      gap: 2,
    }}
  >
    {columns.map((column) => (
      <Column key={column.id} column={column} tasks={tasks} onTaskMove={onTaskMove} />
    ))}
  </Box>
)

interface ColumnProps {
  column: BoardData['columns'][number]
  tasks: BoardData['tasks']
  onTaskMove: (taskId: string, targetColumnId: string) => void
}

const Column = ({ column, tasks, onTaskMove }: ColumnProps) => {
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const taskId = event.dataTransfer.getData('text/plain')
    if (taskId) {
      onTaskMove(taskId, column.id)
    }
  }

  return (
    <Box
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      sx={{
        backgroundColor: 'background.paper',
        borderRadius: 3,
        p: 2,
        minHeight: 400,
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.06)',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h6">{column.title}</Typography>
        <Chip label={`${column.taskIds.length}`} color="primary" size="small" />
      </Stack>
      <Stack spacing={2}>
        {column.taskIds.map((taskId) => {
          const task = tasks[taskId]
          if (!task) return null
          return <TaskCard key={taskId} task={task} />
        })}
      </Stack>
    </Box>
  )
}

const TaskCard = ({ task }: { task: Task }) => (
  <Card
    draggable
    onDragStart={(event) => event.dataTransfer.setData('text/plain', task.id)}
    sx={{ cursor: 'grab' }}
  >
    <CardContent>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Typography fontWeight={600}>{task.title}</Typography>
        <Chip size="small" label={task.priority} color={priorityColorMap[task.priority]} />
      </Stack>
      <Typography variant="body2" color="text.secondary" mt={1}>
        {task.description}
      </Typography>
      <Stack direction="row" spacing={1} mt={1} alignItems="center">
        <Chip size="small" label={`Due ${formatDate(task.dueDate)}`} variant="outlined" />
        <Chip size="small" label={`${task.estimate} pts`} variant="outlined" />
      </Stack>
      <Stack direction="row" alignItems="center" spacing={1} mt={2}>
        <Box
          component="img"
          src={task.assignee.avatar}
          alt={task.assignee.name}
          sx={{ width: 28, height: 28, borderRadius: '50%' }}
        />
        <Typography variant="body2">{task.assignee.name}</Typography>
      </Stack>
    </CardContent>
  </Card>
)
