import { render, screen } from '@testing-library/react'
import { KanbanBoard } from '../KanbanBoard'
import type { BoardData, Task } from '@/types'

const assignee = { id: '1', name: 'Alex', role: 'Eng', availability: 'online' as const }

const tasks: Record<string, Task> = {
  t1: {
    id: 't1',
    title: 'Sample task',
    description: 'Example description',
    status: 'todo',
    priority: 'medium',
    assignee,
    dueDate: new Date().toISOString(),
    tags: [],
    estimate: 3,
    projectId: 'project',
  },
}

const columns: BoardData['columns'] = [
  { id: 'col-1', title: 'Todo', status: 'todo', taskIds: ['t1'] },
]

describe('KanbanBoard', () => {
  it('renders tasks for each column', () => {
    render(<KanbanBoard columns={columns} tasks={tasks} onTaskMove={jest.fn()} />)

    expect(screen.getByText('Sample task')).toBeInTheDocument()
    expect(screen.getByText(/todo/i)).toBeInTheDocument()
  })
})
