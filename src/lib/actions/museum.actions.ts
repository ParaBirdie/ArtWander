'use server'

import { revalidateTag } from 'next/cache'
import { requireUserId } from '@/lib/auth'
import { prisma } from '@/lib/db/client'

export async function saveMuseumAction(museumId: string) {
  const userId = await requireUserId()

  await prisma.savedMuseum.upsert({
    where: { userId_museumId: { userId, museumId } },
    create: { userId, museumId },
    update: {},
  })

  revalidateTag(`user-${userId}-saved`)
}

export async function unsaveMuseumAction(museumId: string) {
  const userId = await requireUserId()

  await prisma.savedMuseum.deleteMany({
    where: { userId, museumId },
  })

  revalidateTag(`user-${userId}-saved`)
}

export async function logVisitAction(museumId: string, visitedAt: string, note?: string) {
  const userId = await requireUserId()

  await prisma.visitLog.create({
    data: {
      userId,
      museumId,
      visitedAt: new Date(visitedAt),
      note,
    },
  })

  revalidateTag(`user-${userId}-visits`)
}
