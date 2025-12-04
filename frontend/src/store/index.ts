import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import boardReducer from './slices/boardSlice'
import notificationReducer from './slices/notificationSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    board: boardReducer,
    notifications: notificationReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
