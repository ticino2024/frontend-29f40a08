import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AnalyticsSummary, TrendPoint } from '@/types'
import { MetricCard } from '@/components/common/MetricCard'

interface AnalyticsOverviewProps {
  summary: AnalyticsSummary
  trends: TrendPoint[]
}

export const AnalyticsOverview = ({ summary, trends }: AnalyticsOverviewProps) => (
  <Box display="flex" flexDirection="column" gap={2}>
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
      }}
    >
      <MetricCard label="Velocity" value={`${summary.velocity} pts`} helper="Last sprint" trend="up" />
      <MetricCard
        label="Completion rate"
        value={`${Math.round(summary.completionRate * 100)}%`}
        helper="Rolling 4 weeks"
        trend="up"
      />
      <MetricCard label="Cycle time" value={`${summary.avgCycleTime} d`} helper="Average" trend="down" />
    </Box>
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Velocity trend</Typography>
          <Typography variant="body2" color="text.secondary">
            Tracking throughput vs. scope
          </Typography>
        </Stack>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={trends} margin={{ top: 10, left: 0, right: 0 }}>
            <defs>
              <linearGradient id="velocity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" hide />
            <YAxis hide />
            <Tooltip />
            <Area type="monotone" dataKey="velocity" stroke="#2563eb" fillOpacity={1} fill="url(#velocity)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  </Box>
)
