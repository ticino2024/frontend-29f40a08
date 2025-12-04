import { useQuery } from '@tanstack/react-query'
import { analyticsService } from '@/services/analyticsService'

export const useAnalyticsInsights = () => {
  const summaryQuery = useQuery({
    queryKey: ['analytics', 'summary'],
    queryFn: analyticsService.fetchSummary,
  })

  const trendsQuery = useQuery({
    queryKey: ['analytics', 'trends'],
    queryFn: analyticsService.fetchTrends,
  })

  return { summaryQuery, trendsQuery }
}
