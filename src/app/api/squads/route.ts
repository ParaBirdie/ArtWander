import { type NextRequest } from 'next/server'
import { getSquads, createNewSquad } from '@/lib/services/squad.service'
import { getCurrentUserId } from '@/lib/auth'
import type { SquadStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const currentUserId = await getCurrentUserId()

  const params = {
    museumId: searchParams.get('museumId') ?? undefined,
    city: searchParams.get('city') ?? undefined,
    dateFrom: searchParams.get('dateFrom') ?? undefined,
    dateTo: searchParams.get('dateTo') ?? undefined,
    status: (searchParams.get('status') as SquadStatus) ?? undefined,
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    pageSize: searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 20,
  }

  const result = await getSquads(params, currentUserId ?? undefined)

  return Response.json({
    data: result.data,
    total: result.total,
    page: params.page,
    pageSize: params.pageSize,
    hasMore: params.page * params.pageSize < result.total,
  })
}

export async function POST(request: NextRequest) {
  const userId = await getCurrentUserId()
  if (!userId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()

  if (!body.museumId || !body.visitDate || !body.maxMembers) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (body.maxMembers < 2 || body.maxMembers > 10) {
    return Response.json({ error: 'maxMembers must be between 2 and 10' }, { status: 400 })
  }

  const squad = await createNewSquad(userId, {
    museumId: body.museumId,
    visitDate: body.visitDate,
    maxMembers: body.maxMembers,
    description: body.description,
    isPublic: body.isPublic,
  })

  return Response.json(squad, { status: 201 })
}
