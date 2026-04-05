'use server'

import { revalidateTag } from 'next/cache'
import { requireUserId } from '@/lib/auth'
import { createSquad, joinSquad } from '@/lib/db/squads'
import type { CreateSquadBody } from '@/types/api'

export async function createSquadAction(body: CreateSquadBody) {
  const userId = await requireUserId()
  const squad = await createSquad(userId, body)
  revalidateTag('squads')
  return squad
}

export async function joinSquadAction(squadId: string) {
  const userId = await requireUserId()
  const result = await joinSquad(squadId, userId)
  if (result.success) {
    revalidateTag(`squad-${squadId}`)
    revalidateTag('squads')
  }
  return result
}
