import { revalidateTag } from 'next/cache'
import { findSquads, findSquadById, createSquad, joinSquad } from '@/lib/db/squads'
import type { SquadListParams, CreateSquadBody } from '@/types/api'

export async function getSquads(params: SquadListParams, currentUserId?: string) {
  return findSquads(params, currentUserId)
}

export async function getSquadById(id: string, currentUserId?: string) {
  return findSquadById(id, currentUserId)
}

export async function createNewSquad(creatorId: string, body: CreateSquadBody) {
  const squad = await createSquad(creatorId, body)
  revalidateTag('squads')
  return squad
}

export async function requestJoinSquad(squadId: string, userId: string) {
  const result = await joinSquad(squadId, userId)
  if (result.success) {
    revalidateTag(`squad-${squadId}`)
  }
  return result
}
