import { Box, MenuItem, TextField, Typography } from '@mui/material'
import { useEffect } from 'react'
import { KanbanBoard } from '@/components/kanban/KanbanBoard'
import { useBoardData } from '@/hooks/useBoardData'
import { useBoardFilters } from '@/hooks/useBoardFilters'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { moveTask, selectBoardState, setBoard } from '@/store/slices/boardSlice'

export const BoardPage = () => {
  const dispatch = useAppDispatch()
  const { boardQuery, updateStatus } = useBoardData()
  const { columns, tasks } = useAppSelector(selectBoardState)
  const { filters, updateFilters } = useBoardFilters()

  useEffect(() => {
    if (boardQuery.data) {
      dispatch(setBoard(boardQuery.data))
    }
  }, [boardQuery.data, dispatch])

  const handleTaskMove = (taskId: string, columnId: string) => {
    const column = columns.find((col) => col.id === columnId)
    if (!column) return
    const sourceColumn = columns.find((col) => col.taskIds.includes(taskId))
    dispatch(
      moveTask({
        taskId,
        sourceColumnId: sourceColumn?.id ?? columnId,
        targetColumnId: columnId,
      }),
    )
    updateStatus.mutate({ taskId, status: column.status })
  }

  const filteredColumns = columns.map((column) => ({
    ...column,
    taskIds: column.taskIds.filter((taskId) => {
      const task = tasks[taskId]
      if (!task) return false
      if (filters.status !== 'all' && task.status !== filters.status) return false
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false
      if (filters.assignee && task.assignee.id !== filters.assignee) return false
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) return false
      return true
    }),
  }))

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={2}>
        Kanban board
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          mb: 3,
        }}
      >
        <Box>
          <TextField
            fullWidth
            placeholder="Search tasks"
            value={filters.search}
            onChange={(event) => updateFilters({ search: event.target.value })}
          />
        </Box>
        <Box>
          <TextField
            select
            label="Status"
            fullWidth
            value={filters.status}
            onChange={(event) => updateFilters({ status: event.target.value as typeof filters.status })}
          >
            {['all', 'backlog', 'todo', 'in_progress', 'review', 'done'].map((status) => (
              <MenuItem key={status} value={status}>
                {status.replace('_', ' ')}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box>
          <TextField
            select
            label="Priority"
            fullWidth
            value={filters.priority}
            onChange={(event) => updateFilters({ priority: event.target.value as typeof filters.priority })}
          >
            {['all', 'low', 'medium', 'high', 'critical'].map((priority) => (
              <MenuItem key={priority} value={priority}>
                {priority}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Box>
      <KanbanBoard columns={filteredColumns} tasks={tasks} onTaskMove={handleTaskMove} />
    </Box>
  )
}
