import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { BoardData, Priority, Task, TaskStatus } from '@/types'
import type { RootState } from '..'

interface BoardFilters {
  search: string
  status: TaskStatus | 'all'
  priority: Priority | 'all'
  assignee: string | null
}

interface BoardState extends BoardFilters {
  columns: BoardData['columns']
  tasks: BoardData['tasks']
  activeProjectId: string | null
}

const initialState: BoardState = {
  columns: [],
  tasks: {},
  activeProjectId: null,
  search: '',
  status: 'all',
  priority: 'all',
  assignee: null,
}

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    setBoard(state, action: PayloadAction<BoardData>) {
      state.columns = action.payload.columns
      state.tasks = action.payload.tasks
    },
    moveTask(
      state,
      action: PayloadAction<{ taskId: string; sourceColumnId: string; targetColumnId: string }>,
    ) {
      const { taskId, sourceColumnId, targetColumnId } = action.payload
      if (sourceColumnId === targetColumnId) return

      const sourceColumn = state.columns.find((column) => column.id === sourceColumnId)
      const targetColumn = state.columns.find((column) => column.id === targetColumnId)

      if (!sourceColumn || !targetColumn) return

      sourceColumn.taskIds = sourceColumn.taskIds.filter((id) => id !== taskId)
      targetColumn.taskIds = Array.from(new Set([...targetColumn.taskIds, taskId]))

      const task = state.tasks[taskId]
      if (task) {
        state.tasks[taskId] = { ...task, status: targetColumn.status }
      }
    },
    upsertTask(state, action: PayloadAction<Task>) {
      state.tasks[action.payload.id] = action.payload
      const column = state.columns.find((col) => col.status === action.payload.status)
      if (column && !column.taskIds.includes(action.payload.id)) {
        column.taskIds.push(action.payload.id)
      }
    },
    setFilters(state, action: PayloadAction<Partial<BoardFilters>>) {
      Object.assign(state, action.payload)
    },
    setActiveProject(state, action: PayloadAction<string>) {
      state.activeProjectId = action.payload
    },
  },
})

export const { setBoard, moveTask, upsertTask, setFilters, setActiveProject } = boardSlice.actions

export const selectBoardState = (state: RootState) => state.board
export const selectBoardFilters = (state: RootState) => ({
  search: state.board.search,
  status: state.board.status,
  priority: state.board.priority,
  assignee: state.board.assignee,
})

export default boardSlice.reducer
