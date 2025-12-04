import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  loginUser,
  logout,
  selectAuthError,
  selectAuthStatus,
  selectCurrentUser,
  signupUser,
  updateProfile,
  type LoginPayload,
  type SignupPayload,
} from '@/store/slices/authSlice'
import type { AuthUser } from '@/types'

export const useAuth = () => {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectCurrentUser)
  const status = useAppSelector(selectAuthStatus)
  const error = useAppSelector(selectAuthError)

  const login = useCallback(
    (payload: LoginPayload) =>
      dispatch(loginUser(payload)).unwrap(),
    [dispatch],
  )

  const signup = useCallback(
    (payload: SignupPayload) =>
      dispatch(signupUser(payload)).unwrap(),
    [dispatch],
  )

  const signOut = useCallback(() => {
    dispatch(logout())
  }, [dispatch])

  const mutateProfile = useCallback(
    (payload: Partial<AuthUser>) => {
      dispatch(updateProfile(payload))
    },
    [dispatch],
  )

  return { user, status, error, login, signup, signOut, updateProfile: mutateProfile }
}
