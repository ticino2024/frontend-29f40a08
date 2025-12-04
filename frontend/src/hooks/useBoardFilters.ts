import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectBoardFilters } from '@/store/slices/boardSlice'
import { setFilters } from '@/store/slices/boardSlice'

export const useBoardFilters = () => {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectBoardFilters)

  const updateFilters = useCallback(
    (next: Partial<typeof filters>) => {
      dispatch(setFilters(next))
    },
    [dispatch],
  )

  return { filters, updateFilters }
}
