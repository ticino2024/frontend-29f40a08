export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'review' | 'done'
export type Priority = 'low' | 'medium' | 'high' | 'critical'

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar?: string
  availability: 'online' | 'offline' | 'busy'
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  assignee: TeamMember
  dueDate: string
  tags: string[]
  estimate: number
  projectId: string
}

export interface Column {
  id: string
  title: string
  status: TaskStatus
  taskIds: string[]
  wipLimit?: number
}

export interface BoardData {
  columns: Column[]
  tasks: Record<string, Task>
}

export interface Notification {
  id: string
  message: string
  type: 'task' | 'system' | 'alert'
  read: boolean
  createdAt: string
  link?: string
}

export interface ProjectMetric {
  title: string
  value: number
  unit?: string
  trend: 'up' | 'down' | 'flat'
}

export interface AnalyticsSummary {
  velocity: number
  avgCycleTime: number
  completionRate: number
  activeRisks: number
  metrics: ProjectMetric[]
  trendPoints: TrendPoint[]
}

export interface TrendPoint {
  date: string
  velocity: number
  scope: number
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'on_track' | 'at_risk' | 'off_track'
  dueDate: string
  metrics: ProjectMetric[]
  team: TeamMember[]
}

export interface AuthUser {
  id: string
  name: string
  email: string
  avatar: string
  role: string
  token: string
}

export interface ChatMessage {
  id: string
  message: string
  createdAt: string
  author: TeamMember
}
