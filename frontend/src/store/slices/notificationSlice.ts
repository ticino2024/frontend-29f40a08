import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Notification } from '@/types'
import type { RootState } from '..'

interface NotificationState {
  items: Notification[]
  unread: number
  status: 'idle' | 'connecting' | 'connected' | 'error'
}

const initialState: NotificationState = {
  items: [],
  unread: 0,
  status: 'idle',
}

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, action: PayloadAction<Notification>) {
      state.items = [action.payload, ...state.items].slice(0, 20)
      state.unread += 1
    },
    markAsRead(state, action: PayloadAction<string>) {
      state.items = state.items.map((item) =>
        item.id === action.payload ? { ...item, read: true } : item,
      )
      state.unread = Math.max(0, state.unread - 1)
    },
    markAllAsRead(state) {
      state.items = state.items.map((item) => ({ ...item, read: true }))
      state.unread = 0
    },
    setConnectionStatus(state, action: PayloadAction<NotificationState['status']>) {
      state.status = action.payload
    },
    seedNotifications(state, action: PayloadAction<Notification[]>) {
      state.items = action.payload
      state.unread = action.payload.filter((item) => !item.read).length
    },
  },
})

export const { addNotification, markAsRead, markAllAsRead, setConnectionStatus, seedNotifications } =
  notificationSlice.actions

export const selectNotifications = (state: RootState) => state.notifications.items
export const selectUnreadCount = (state: RootState) => state.notifications.unread
export const selectNotificationStatus = (state: RootState) => state.notifications.status

export default notificationSlice.reducer
