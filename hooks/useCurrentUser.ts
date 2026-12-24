'use client'

import { currentUserAtom } from '@/lib/atoms'
import { useAtomValue } from 'jotai'

export function useCurrentUser() {
  return useAtomValue(currentUserAtom)
}

export function useCurrentUserId() {
  return useCurrentUser()?.id
}
