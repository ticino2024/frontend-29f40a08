import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { AnalyticsOverview } from '@/components/analytics/AnalyticsOverview'
import { useAnalyticsInsights } from '@/hooks/useAnalyticsInsights'
import { analyticsService } from '@/services/analyticsService'

export const AnalyticsPage = () => {
  const { summaryQuery, trendsQuery } = useAnalyticsInsights()
  const projectsQuery = useQuery({ queryKey: ['projects'], queryFn: analyticsService.fetchProjects })

  if (!summaryQuery.data || !trendsQuery.data) {
    return <Typography>Loading analytics...</Typography>
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" fontWeight={700}>
        Project analytics
      </Typography>
      <AnalyticsOverview summary={summaryQuery.data} trends={trendsQuery.data} />
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
        }}
      >
        {projectsQuery.data?.map((project) => (
          <Box key={project.id}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">{project.name}</Typography>
                  <Chip
                    label={project.status.replace('_', ' ')}
                    color={project.status === 'off_track' ? 'error' : project.status === 'at_risk' ? 'warning' : 'success'}
                  />
                </Stack>
                <Typography color="text.secondary" mt={1}>
                  {project.description}
                </Typography>
                <Stack direction="row" gap={2} mt={2}>
                  {project.metrics.map((metric) => (
                    <Stack key={metric.title} spacing={0}>
                      <Typography variant="body2" color="text.secondary">
                        {metric.title}
                      </Typography>
                      <Typography variant="h6">{metric.value}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>
    </Stack>
  )
}
