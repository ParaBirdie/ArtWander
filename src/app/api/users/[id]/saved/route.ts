import { type NextRequest } from 'next/server'
import { prisma } from '@/lib/db/client'
import { getCurrentUserId } from '@/lib/auth'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const currentUserId = await getCurrentUserId()
  const { id } = await params

  if (currentUserId !== id) {
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  }

  const saved = await prisma.savedMuseum.findMany({
    where: { userId: id },
    include: {
      museum: {
        select: {
          id: true,
          name: true,
          city: true,
          coverImage: true,
          artTypes: true,
          rating: true,
          price: true,
          isOpenToday: true,
          _count: { select: { exhibitions: true } },
        },
      },
    },
    orderBy: { savedAt: 'desc' },
  })

  return Response.json(
    saved.map(({ museum, savedAt }) => ({
      ...museum,
      currentExhibitionCount: museum._count.exhibitions,
      savedAt: savedAt.toISOString(),
    })),
  )
}
