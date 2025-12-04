import { apiClient } from './api-client'
import type { LoginPayload, SignupPayload } from '@/store/slices/authSlice'
import type { AuthUser } from '@/types'
import { mockUser } from '@/utils/mockData'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const withFallback = async <T>(operation: () => Promise<T>, fallback: () => Promise<T> | T) => {
  try {
    return await operation()
  } catch (error) {
    console.warn('Falling back to mock response', error)
    return fallback()
  }
}

const buildUser = (overrides: Partial<AuthUser> = {}): AuthUser => ({
  ...mockUser,
  id: overrides.id ?? crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 9),
  name: overrides.name ?? mockUser.name,
  email: overrides.email ?? mockUser.email,
  token: overrides.token ?? `mock-token-${Date.now()}`,
  avatar: overrides.avatar ?? mockUser.avatar,
  role: overrides.role ?? mockUser.role,
})

export const authService = {
  login: (payload: LoginPayload) =>
    withFallback(async () => {
      const { data } = await apiClient.post<AuthUser>('/auth/login', payload)
      return data
    }, async () => {
      await delay(450)
      return buildUser({ email: payload.email })
    }),
  signup: (payload: SignupPayload) =>
    withFallback(async () => {
      const { data } = await apiClient.post<AuthUser>('/auth/signup', payload)
      return data
    }, async () => {
      await delay(600)
      return buildUser({ name: payload.name, email: payload.email })
    }),
  fetchProfile: () =>
    withFallback(async () => {
      const { data } = await apiClient.get<AuthUser>('/auth/me')
      return data
    }, async () => {
      await delay(300)
      return buildUser()
    }),
}
