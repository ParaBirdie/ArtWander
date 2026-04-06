import { type NextRequest } from 'next/server'
import { prisma } from '@/lib/db/client'
import { getCurrentUserId } from '@/lib/auth'
import { ArtType } from '@prisma/client'

const VALID_ART_TYPES = new Set<string>(Object.values(ArtType))

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      avatar: true,
      bio: true,
      interests: true,
      cityPreference: true,
      createdAt: true,
      _count: {
        select: {
          visitLogs: true,
          savedMuseums: true,
          createdSquads: true,
        },
      },
    },
  })

  if (!user) {
    return Response.json({ error: 'User not found' }, { status: 404 })
  }

  return Response.json({
    id: user.id,
    name: user.name,
    avatar: user.avatar,
    bio: user.bio,
    interests: user.interests,
    cityPreference: user.cityPreference,
    visitCount: user._count.visitLogs,
    savedCount: user._count.savedMuseums,
    squadCount: user._count.createdSquads,
    joinedAt: user.createdAt.toISOString(),
  })
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const currentUserId = await getCurrentUserId()
  const { id } = await params

  if (currentUserId !== id) {
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await request.json()

  // Validate interests before touching the DB
  if (body.interests !== undefined) {
    if (!Array.isArray(body.interests) || body.interests.some((v: unknown) => !VALID_ART_TYPES.has(v as string))) {
      return Response.json({ error: 'Invalid interests value' }, { status: 400 })
    }
  }

  const user = await prisma.user.update({
    where: { id },
    data: {
      ...(body.name && { name: body.name }),
      ...(body.bio !== undefined && { bio: body.bio }),
      ...(body.interests && { interests: body.interests as ArtType[] }),
      ...(body.cityPreference !== undefined && { cityPreference: body.cityPreference }),
    },
    select: { id: true, name: true, avatar: true, bio: true, interests: true },
  })

  return Response.json(user)
}
