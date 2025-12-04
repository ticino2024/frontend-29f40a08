import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { boardService } from '@/services/boardService'
import type { TaskStatus } from '@/types'

export const useBoardData = (projectId?: string) => {
  const queryClient = useQueryClient()

  const boardQuery = useQuery({
    queryKey: ['board', projectId ?? 'default'],
    queryFn: () => boardService.fetchBoard(projectId),
  })

  const updateStatus = useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: TaskStatus }) =>
      boardService.updateTaskStatus(taskId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board'] })
    },
  })

  return { boardQuery, updateStatus }
}
