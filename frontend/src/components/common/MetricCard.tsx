import TrendingDownIcon from '@mui/icons-material/TrendingDown'
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { Box, Card, CardContent, Typography } from '@mui/material'

interface MetricCardProps {
  label: string
  value: string | number
  helper?: string
  trend?: 'up' | 'down' | 'flat'
}

export const MetricCard = ({ label, value, helper, trend = 'flat' }: MetricCardProps) => (
  <Card>
    <CardContent>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Box display="flex" alignItems="center" gap={1} mt={1}
        sx={{ fontSize: 28, fontWeight: 600 }}>
        {value}
        {trend === 'up' && <TrendingUpIcon color="success" />}
        {trend === 'down' && <TrendingDownIcon color="error" />}
        {trend === 'flat' && <TrendingFlatIcon color="action" />}
      </Box>
      {helper && (
        <Typography variant="body2" color="text.secondary">
          {helper}
        </Typography>
      )}
    </CardContent>
  </Card>
)
