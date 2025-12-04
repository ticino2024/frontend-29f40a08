import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { authService } from '@/services/authService'
import type { AuthUser } from '@/types'
import type { RootState } from '..'

export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload extends LoginPayload {
  name: string
  teamCode?: string
}

interface AuthState {
  user: AuthUser | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error?: string | null
}

const STORAGE_KEY = 'taskforge::auth'
const TOKEN_KEY = `${STORAGE_KEY}::token`

const readPersistedUser = (): AuthUser | null => {
  if (typeof window === 'undefined') return null
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY)
    return serialized ? (JSON.parse(serialized) as AuthUser) : null
  } catch (error) {
    console.warn('Unable to read persisted auth user', error)
    return null
  }
}

const writePersistedUser = (user: AuthUser | null) => {
  if (typeof window === 'undefined') return
  try {
    if (user) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      window.localStorage.setItem(TOKEN_KEY, user.token)
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
      window.localStorage.removeItem(TOKEN_KEY)
    }
  } catch (error) {
    console.warn('Unable to persist auth user', error)
  }
}

const initialState: AuthState = {
  user: readPersistedUser(),
  status: 'idle',
  error: null,
}

export const loginUser = createAsyncThunk<AuthUser, LoginPayload>(
  'auth/login',
  async (payload, thunkAPI) => {
    try {
      return await authService.login(payload)
    } catch (error) {
      return thunkAPI.rejectWithValue(error instanceof Error ? error.message : 'Unable to login')
    }
  },
)

export const signupUser = createAsyncThunk<AuthUser, SignupPayload>(
  'auth/signup',
  async (payload, thunkAPI) => {
    try {
      return await authService.signup(payload)
    } catch (error) {
      return thunkAPI.rejectWithValue(error instanceof Error ? error.message : 'Unable to create account')
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.status = 'idle'
      state.error = null
      writePersistedUser(null)
    },
    updateProfile(state, action: PayloadAction<Partial<AuthUser>>) {
      if (!state.user) return
      state.user = { ...state.user, ...action.payload }
      writePersistedUser(state.user)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        writePersistedUser(action.payload)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) ?? 'Invalid email or password'
      })
      .addCase(signupUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        writePersistedUser(action.payload)
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) ?? 'Unable to create account'
      })
  },
})

export const { logout, updateProfile } = authSlice.actions

export const selectCurrentUser = (state: RootState) => state.auth.user
export const selectAuthStatus = (state: RootState) => state.auth.status
export const selectAuthError = (state: RootState) => state.auth.error
export const selectIsAuthenticated = (state: RootState) => Boolean(state.auth.user)

export default authSlice.reducer
