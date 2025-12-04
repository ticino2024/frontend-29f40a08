import { Avatar, Box, Button, Card, CardContent, Divider, List, ListItem, ListItemAvatar, ListItemText, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  markAllAsRead,
  markAsRead,
  selectNotifications,
  selectUnreadCount,
} from '@/store/slices/notificationSlice'
import { formatRelativeDate } from '@/utils/formatters'

export const NotificationCenter = () => {
  const notifications = useAppSelector(selectNotifications)
  const unread = useAppSelector(selectUnreadCount)
  const dispatch = useAppDispatch()

  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6">Notifications</Typography>
          <Typography color="text.secondary" mt={1}>
            You are all caught up.
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">Notifications</Typography>
          {unread > 0 && (
            <Button size="small" onClick={() => dispatch(markAllAsRead())}>
              Mark all as read
            </Button>
          )}
        </Stack>
        <List sx={{ maxHeight: 320, overflow: 'auto', mt: 1 }}>
          {notifications.map((notification, index) => (
            <Box key={notification.id}>
              <ListItem
                alignItems="flex-start"
                sx={{ opacity: notification.read ? 0.7 : 1 }}
                secondaryAction={
                  !notification.read && (
                    <Button size="small" onClick={() => dispatch(markAsRead(notification.id))}>
                      Read
                    </Button>
                  )
                }
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: notification.type === 'alert' ? 'error.main' : 'primary.main' }}>
                    {notification.type === 'alert' ? '!'.toUpperCase() : '✓'}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={notification.message}
                  secondary={
                    <Typography variant="caption" color="text.secondary">
                      {formatRelativeDate(notification.createdAt)}
                    </Typography>
                  }
                />
              </ListItem>
              {index < notifications.length - 1 && <Divider component="li" />}
            </Box>
          ))}
        </List>
      </CardContent>
    </Card>
  )
}
