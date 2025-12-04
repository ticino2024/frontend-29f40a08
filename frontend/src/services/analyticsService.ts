import { apiClient } from './api-client'
import type { AnalyticsSummary, Project } from '@/types'
import { mockAnalyticsSummary, mockProjects, mockTrendPoints } from '@/utils/mockData'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const withFallback = async <T>(operation: () => Promise<T>, fallback: () => Promise<T> | T) => {
  try {
    return await operation()
  } catch (error) {
    console.warn('Analytics service fallback', error)
    return fallback()
  }
}

export const analyticsService = {
  fetchSummary: () =>
    withFallback(async () => {
      const { data } = await apiClient.get<AnalyticsSummary>('/analytics/summary')
      return data
    }, async () => {
      await delay(200)
      return mockAnalyticsSummary
    }),
  fetchTrends: () =>
    withFallback(async () => {
      const { data } = await apiClient.get('/analytics/trends')
      return data
    }, async () => {
      await delay(200)
      return mockTrendPoints
    }),
  fetchProjects: () =>
    withFallback(async () => {
      const { data } = await apiClient.get<Project[]>('/projects')
      return data
    }, async () => {
      await delay(200)
      return mockProjects
    }),
}
