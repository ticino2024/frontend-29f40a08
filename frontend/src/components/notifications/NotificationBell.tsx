import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import { Badge, IconButton } from '@mui/material'

interface NotificationBellProps {
  count: number
  onClick?: () => void
}

export const NotificationBell = ({ count, onClick }: NotificationBellProps) => (
  <IconButton color="inherit" onClick={onClick} aria-label="notifications">
    <Badge badgeContent={count} color="error">
      <NotificationsNoneIcon />
    </Badge>
  </IconButton>
)
