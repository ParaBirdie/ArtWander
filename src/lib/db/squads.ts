import { prisma } from './client'
import { SquadStatus, MembershipStatus } from '@prisma/client'
import type { SquadListParams, SquadSummary, CreateSquadBody } from '@/types/api'

const SQUAD_INCLUDE = {
  museum: {
    select: { id: true, name: true, city: true, coverImage: true },
  },
  creator: {
    select: { id: true, name: true, avatar: true },
  },
  members: {
    where: { status: MembershipStatus.APPROVED },
    include: {
      user: { select: { id: true, name: true, avatar: true } },
    },
    take: 5,
  },
  _count: {
    select: {
      members: { where: { status: MembershipStatus.APPROVED } },
    },
  },
} as const

function mapSquad(squad: any, currentUserId?: string): SquadSummary {
  return {
    id: squad.id,
    museum: squad.museum,
    visitDate: squad.visitDate.toISOString(),
    maxMembers: squad.maxMembers,
    currentMembers: squad._count.members,
    members: squad.members.map((m: any) => m.user),
    description: squad.description,
    createdBy: squad.creator,
    isJoined: currentUserId
      ? squad.members.some((m: any) => m.user.id === currentUserId)
      : false,
    status: squad.status,
  }
}

export async function findSquads(
  params: SquadListParams,
  currentUserId?: string,
): Promise<{ data: SquadSummary[]; total: number }> {
  const {
    museumId,
    city,
    dateFrom,
    dateTo,
    status = SquadStatus.OPEN,
    page = 1,
    pageSize = 20,
  } = params

  const where = {
    isPublic: true,
    ...(museumId && { museumId }),
    ...(city && { museum: { city } }),
    ...(status && { status }),
    ...(dateFrom || dateTo
      ? {
          visitDate: {
            ...(dateFrom && { gte: new Date(dateFrom) }),
            ...(dateTo && { lte: new Date(dateTo) }),
          },
        }
      : { visitDate: { gte: new Date() } }),
  }

  const [squads, total] = await Promise.all([
    prisma.squad.findMany({
      where,
      include: SQUAD_INCLUDE,
      orderBy: { visitDate: 'asc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.squad.count({ where }),
  ])

  return {
    data: squads.map((s) => mapSquad(s, currentUserId)),
    total,
  }
}

export async function findSquadById(
  id: string,
  currentUserId?: string,
): Promise<SquadSummary | null> {
  const squad = await prisma.squad.findUnique({
    where: { id, isPublic: true },
    include: SQUAD_INCLUDE,
  })

  if (!squad) return null
  return mapSquad(squad, currentUserId)
}

export async function createSquad(
  creatorId: string,
  body: CreateSquadBody,
): Promise<SquadSummary> {
  const squad = await prisma.squad.create({
    data: {
      creatorId,
      museumId: body.museumId,
      visitDate: new Date(body.visitDate),
      maxMembers: body.maxMembers,
      description: body.description,
      isPublic: body.isPublic ?? true,
      members: {
        create: {
          userId: creatorId,
          status: MembershipStatus.APPROVED,
        },
      },
    },
    include: SQUAD_INCLUDE,
  })

  return mapSquad(squad, creatorId)
}

export async function joinSquad(
  squadId: string,
  userId: string,
): Promise<{ success: boolean; message: string }> {
  return prisma.$transaction(async (tx) => {
    const squad = await tx.squad.findUnique({
      where: { id: squadId },
      select: {
        status: true,
        maxMembers: true,
        _count: {
          select: { members: { where: { status: MembershipStatus.APPROVED } } },
        },
      },
    })

    if (!squad) return { success: false, message: 'Squad not found' }
    if (squad.status !== SquadStatus.OPEN) return { success: false, message: 'Squad is not open' }
    if (squad._count.members >= squad.maxMembers) {
      return { success: false, message: 'Squad is full' }
    }

    const existing = await tx.squadMember.findUnique({
      where: { squadId_userId: { squadId, userId } },
      select: { id: true },
    })

    if (existing) return { success: false, message: 'Already a member' }

    // Create member directly as APPROVED (simplified approval flow)
    await tx.squadMember.create({
      data: { squadId, userId, status: MembershipStatus.APPROVED },
    })

    // Mark squad as FULL if now at capacity
    if (squad._count.members + 1 >= squad.maxMembers) {
      await tx.squad.update({
        where: { id: squadId },
        data: { status: SquadStatus.FULL },
      })
    }

    return { success: true, message: 'Joined successfully' }
  })
}
