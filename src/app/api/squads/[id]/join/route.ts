import { type NextRequest } from 'next/server'
import { requestJoinSquad } from '@/lib/services/squad.service'
import { getCurrentUserId } from '@/lib/auth'

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getCurrentUserId()
  if (!userId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id: squadId } = await params
  const result = await requestJoinSquad(squadId, userId)

  if (!result.success) {
    return Response.json({ error: result.message }, { status: 400 })
  }

  return Response.json({ message: result.message })
}
