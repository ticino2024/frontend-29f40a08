import { addDays, formatISO, subDays } from 'date-fns'
import type {
  AnalyticsSummary,
  AuthUser,
  BoardData,
  Notification,
  Project,
  Task,
  TeamMember,
  TrendPoint,
} from '@/types'

const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`

const teamMembers: TeamMember[] = [
  {
    id: uid('member'),
    name: 'Amina Patel',
    role: 'Product Manager',
    availability: 'online',
    avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=amina',
  },
  {
    id: uid('member'),
    name: 'Marcus Lee',
    role: 'Tech Lead',
    availability: 'busy',
    avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=marcus',
  },
  {
    id: uid('member'),
    name: 'Isabella Rossi',
    role: 'Design Lead',
    availability: 'offline',
    avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=isabella',
  },
]

const createTask = (overrides: Partial<Task>): Task => ({
  id: overrides.id ?? uid('task'),
  title: overrides.title ?? 'Untitled task',
  description:
    overrides.description ?? 'Improve the experience for the analytics dashboard and address open bugs.',
  status: overrides.status ?? 'backlog',
  priority: overrides.priority ?? 'medium',
  assignee: overrides.assignee ?? teamMembers[0],
  dueDate: overrides.dueDate ?? formatISO(addDays(new Date(), 5)),
  tags: overrides.tags ?? ['frontend'],
  estimate: overrides.estimate ?? 3,
  projectId: overrides.projectId ?? 'project-1',
})

const backlog = createTask({
  title: 'Define Q1 success metrics',
  status: 'backlog',
  priority: 'high',
})
const todo = createTask({
  title: 'Ship kanban swimlanes',
  status: 'todo',
  priority: 'critical',
  assignee: teamMembers[1],
  estimate: 5,
})
const inProgress = createTask({
  title: 'Implement analytics API integration',
  status: 'in_progress',
  priority: 'high',
  assignee: teamMembers[1],
  estimate: 8,
})
const reviewTask = createTask({
  title: 'Team onboarding improvements',
  status: 'review',
})
const doneTask = createTask({
  title: 'Design sync notifications',
  status: 'done',
  priority: 'medium',
})

export const mockTasks: Record<string, Task> = [backlog, todo, inProgress, reviewTask, doneTask].reduce(
  (acc, task) => ({
    ...acc,
    [task.id]: task,
  }),
  {},
)

export const mockBoardData: BoardData = {
  columns: [
    { id: 'column-1', title: 'Backlog', status: 'backlog', taskIds: [backlog.id] },
    { id: 'column-2', title: 'Ready', status: 'todo', taskIds: [todo.id] },
    { id: 'column-3', title: 'In Progress', status: 'in_progress', taskIds: [inProgress.id] },
    { id: 'column-4', title: 'In Review', status: 'review', taskIds: [reviewTask.id] },
    { id: 'column-5', title: 'Done', status: 'done', taskIds: [doneTask.id] },
  ],
  tasks: mockTasks,
}

export const mockNotifications: Notification[] = [
  {
    id: uid('notification'),
    message: 'Marcus moved "Ship kanban swimlanes" to In Progress',
    type: 'task',
    read: false,
    createdAt: formatISO(subDays(new Date(), 0)),
    link: '/boards',
  },
  {
    id: uid('notification'),
    message: 'New comment on "Analytics API integration"',
    type: 'task',
    read: true,
    createdAt: formatISO(subDays(new Date(), 1)),
  },
  {
    id: uid('notification'),
    message: 'Sprint 18 is at risk: cycle time increased 12%',
    type: 'alert',
    read: false,
    createdAt: formatISO(subDays(new Date(), 2)),
    link: '/analytics',
  },
]

export const mockTrendPoints: TrendPoint[] = Array.from({ length: 7 }).map((_, index) => ({
  date: formatISO(subDays(new Date(), 6 - index)),
  velocity: 30 + index * 2,
  scope: 45 - index * 3,
}))

export const mockAnalyticsSummary: AnalyticsSummary = {
  velocity: 38,
  completionRate: 0.76,
  avgCycleTime: 4.2,
  activeRisks: 2,
  metrics: [
    { title: 'Commits', value: 184, trend: 'up', unit: 'last 7d' },
    { title: 'Deploys', value: 8, trend: 'flat', unit: 'last 7d' },
    { title: 'Bugs', value: 11, trend: 'down', unit: 'open' },
  ],
  trendPoints: mockTrendPoints,
}

export const mockProjects: Project[] = [
  {
    id: 'project-1',
    name: 'Realtime collaboration',
    description: 'Enable live updates across kanban, docs, and analytics dashboards.',
    status: 'on_track',
    dueDate: formatISO(addDays(new Date(), 24)),
    metrics: [
      { title: 'Progress', value: 78, trend: 'up', unit: '%' },
      { title: 'Risks', value: 1, trend: 'flat' },
    ],
    team: teamMembers,
  },
  {
    id: 'project-2',
    name: 'Mobile parity',
    description: 'Deliver responsive experience and offline-ready mobile web.',
    status: 'at_risk',
    dueDate: formatISO(addDays(new Date(), 45)),
    metrics: [
      { title: 'Progress', value: 52, trend: 'flat', unit: '%' },
      { title: 'Risks', value: 3, trend: 'up' },
    ],
    team: teamMembers,
  },
]

export const mockUser: AuthUser = {
  id: 'user-1',
  name: 'Elena Martinez',
  email: 'elena.martinez@example.com',
  avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=elena',
  role: 'Head of Delivery',
  token: 'demo-token',
}
