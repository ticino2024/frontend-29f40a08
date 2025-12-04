import { useEffect } from 'react'
import { env } from '@/config/env'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCurrentUser } from '@/store/slices/authSlice'
import {
  addNotification,
  seedNotifications,
  setConnectionStatus,
} from '@/store/slices/notificationSlice'
import { mockNotifications } from '@/utils/mockData'
import type { Notification } from '@/types'

const buildMockNotification = (): Notification => ({
  id: `notif-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 9)}`,
  message: 'Standup reminder: drop blockers in #team-channel',
  type: 'system',
  read: false,
  createdAt: new Date().toISOString(),
})

export const useRealtimeNotifications = () => {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectCurrentUser)

  useEffect(() => {
    if (!user) return

    dispatch(seedNotifications(mockNotifications))
    dispatch(setConnectionStatus('connecting'))

    let socket: WebSocket | null = null
    let fallbackInterval: ReturnType<typeof setInterval> | null = null

    const connect = () => {
      try {
        socket = new WebSocket(`${env.websocketUrl}?token=${user.token}`)
        socket.onopen = () => dispatch(setConnectionStatus('connected'))
        socket.onmessage = (event) => {
          try {
            const payload = JSON.parse(event.data) as Notification
            dispatch(addNotification(payload))
          } catch {
            dispatch(addNotification(buildMockNotification()))
          }
        }
        socket.onerror = () => dispatch(setConnectionStatus('error'))
        socket.onclose = () => dispatch(setConnectionStatus('idle'))
      } catch (error) {
        console.warn('Unable to open websocket connection, using fallback', error)
        dispatch(setConnectionStatus('error'))
      }
    }

    connect()

    fallbackInterval = setInterval(() => {
      dispatch(addNotification(buildMockNotification()))
    }, 45000)

    return () => {
      socket?.close()
      if (fallbackInterval) clearInterval(fallbackInterval)
    }
  }, [dispatch, user])
}
