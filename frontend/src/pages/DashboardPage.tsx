import AddIcon from '@mui/icons-material/Add'
import { Box, Button, Stack, Typography } from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { AnalyticsOverview } from '@/components/analytics/AnalyticsOverview'
import { TeamChat } from '@/components/collaboration/TeamChat'
import { TaskForm } from '@/components/forms/TaskForm'
import { NotificationCenter } from '@/components/notifications/NotificationCenter'
import { UpcomingTasks } from '@/components/dashboard/UpcomingTasks'
import { analyticsService } from '@/services/analyticsService'
import { boardService } from '@/services/boardService'

export const DashboardPage = () => {
  const [isTaskModalOpen, setTaskModalOpen] = useState(false)
  const queryClient = useQueryClient()

  const summaryQuery = useQuery({ queryKey: ['analytics', 'summary'], queryFn: analyticsService.fetchSummary })
  const trendsQuery = useQuery({ queryKey: ['analytics', 'trends'], queryFn: analyticsService.fetchTrends })
  const boardQuery = useQuery({ queryKey: ['board', 'dashboard'], queryFn: () => boardService.fetchBoard() })

  const createTask = useMutation({
    mutationFn: boardService.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board'] })
      setTaskModalOpen(false)
    },
  })

  const upcomingTasks = boardQuery.data
    ? boardQuery.data.columns
        .flatMap((column) => column.taskIds.map((id) => boardQuery.data.tasks[id]))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 4)
    : []

  return (
    <Stack spacing={3}>
      <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Welcome back
          </Typography>
          <Typography color="text.secondary">Keep your workstreams aligned and moving</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setTaskModalOpen(true)}>
          New task
        </Button>
      </Box>

      {summaryQuery.data && trendsQuery.data && (
        <AnalyticsOverview summary={summaryQuery.data} trends={trendsQuery.data} />
      )}

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
        }}
      >
        <UpcomingTasks tasks={upcomingTasks} />
        <NotificationCenter />
        <TeamChat />
      </Box>

      <TaskForm
        open={isTaskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={async (values) => {
          await createTask.mutateAsync({
            title: values.title,
            description: values.description,
            status: values.status,
            priority: values.priority,
            assignee:
              boardQuery.data?.tasks[Object.keys(boardQuery.data.tasks)[0]]?.assignee ?? {
                id: 'self',
                name: 'Unassigned',
                role: 'Contributor',
                availability: 'online',
                avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=you',
              },
            dueDate: new Date().toISOString(),
            tags: [],
            estimate: 2,
            projectId: 'project-1',
          })
        }}
        loading={createTask.isPending}
      />
    </Stack>
  )
}
