import { type NextRequest } from 'next/server'
import { getSquadById } from '@/lib/services/squad.service'
import { getCurrentUserId } from '@/lib/auth'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const currentUserId = await getCurrentUserId()
  const squad = await getSquadById(id, currentUserId ?? undefined)

  if (!squad) {
    return Response.json({ error: 'Squad not found' }, { status: 404 })
  }

  return Response.json(squad)
}
