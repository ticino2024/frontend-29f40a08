import { apiClient } from './api-client'
import type { BoardData, Task, TaskStatus } from '@/types'
import { mockBoardData, mockTasks } from '@/utils/mockData'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const withFallback = async <T>(operation: () => Promise<T>, fallback: () => Promise<T> | T) => {
  try {
    return await operation()
  } catch (error) {
    console.warn('Board service fallback', error)
    return fallback()
  }
}

export const boardService = {
  fetchBoard: (projectId?: string) =>
    withFallback(async () => {
      const { data } = await apiClient.get<BoardData>(`/projects/${projectId ?? 'default'}/board`)
      return data
    }, async () => {
      await delay(250)
      return mockBoardData
    }),
  createTask: (task: Omit<Task, 'id'>) =>
    withFallback(async () => {
      const { data } = await apiClient.post<Task>('/tasks', task)
      return data
    }, async () => {
      await delay(200)
      const created: Task = { ...task, id: crypto.randomUUID?.() ?? `${Date.now()}` }
      mockTasks[created.id] = created
      mockBoardData.tasks[created.id] = created
      const column = mockBoardData.columns.find((col) => col.status === created.status)
      column?.taskIds.push(created.id)
      return created
    }),
  updateTaskStatus: (taskId: string, status: TaskStatus) =>
    withFallback(async () => {
      const { data } = await apiClient.patch<Task>(`/tasks/${taskId}`, { status })
      return data
    }, async () => {
      await delay(200)
      const task = mockBoardData.tasks[taskId]
      if (!task) {
        throw new Error('Task not found')
      }
      mockBoardData.tasks[taskId] = { ...task, status }
      mockBoardData.columns.forEach((column) => {
        column.taskIds = column.taskIds.filter((id) => id !== taskId)
        if (column.status === status) {
          column.taskIds.push(taskId)
        }
      })
      return mockBoardData.tasks[taskId]
    }),
}
