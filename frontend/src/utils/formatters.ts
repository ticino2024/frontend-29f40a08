import { format, formatDistanceToNow } from 'date-fns'
import type { Priority } from '@/types'

export const formatDate = (value: string) => format(new Date(value), 'MMM d, yyyy')

export const formatRelativeDate = (value: string) =>
  formatDistanceToNow(new Date(value), { addSuffix: true })

export const priorityColorMap: Record<Priority, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
  low: 'success',
  medium: 'info',
  high: 'warning',
  critical: 'error',
}
