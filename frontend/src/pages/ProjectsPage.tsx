import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { analyticsService } from '@/services/analyticsService'

export const ProjectsPage = () => {
  const { data } = useQuery({ queryKey: ['projects'], queryFn: analyticsService.fetchProjects })

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4">Projects</Typography>
          <Typography color="text.secondary">Track health across initiatives</Typography>
        </Box>
        <Button variant="contained">New project</Button>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
        }}
      >
        {data?.map((project) => (
          <Box key={project.id}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography variant="h6">{project.name}</Typography>
                    <Typography color="text.secondary">Due {new Date(project.dueDate).toLocaleDateString()}</Typography>
                  </Box>
                  <Chip
                    label={project.status.replace('_', ' ')}
                    color={project.status === 'off_track' ? 'error' : project.status === 'at_risk' ? 'warning' : 'success'}
                  />
                </Stack>
                <Typography mt={2}>{project.description}</Typography>
                <Stack direction="row" spacing={2} mt={2}>
                  {project.metrics.map((metric) => (
                    <Box key={metric.title}>
                      <Typography variant="body2" color="text.secondary">
                        {metric.title}
                      </Typography>
                      <Typography fontWeight={600}>{metric.value}</Typography>
                    </Box>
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
