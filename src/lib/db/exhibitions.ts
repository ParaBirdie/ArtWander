import { prisma } from './client'
import type { ExhibitionSummary } from '@/types/api'

const ENDING_SOON_DAYS = 14

function isEndingSoon(endDate: Date): boolean {
  const daysLeft = (endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  return daysLeft >= 0 && daysLeft <= ENDING_SOON_DAYS
}

export async function findExhibitionsByMuseum(museumId: string): Promise<ExhibitionSummary[]> {
  const now = new Date()

  const exhibitions = await prisma.exhibition.findMany({
    where: {
      museumId,
      endDate: { gte: now },
    },
    include: {
      museum: { select: { name: true } },
    },
    orderBy: { startDate: 'asc' },
  })

  return exhibitions.map((ex) => ({
    id: ex.id,
    museumId: ex.museumId,
    museumName: ex.museum.name,
    name: ex.name,
    curator: ex.curator,
    artists: ex.artists,
    coverImage: ex.coverImage,
    startDate: ex.startDate.toISOString(),
    endDate: ex.endDate.toISOString(),
    artTypes: ex.artTypes,
    description: ex.description,
    isEndingSoon: isEndingSoon(ex.endDate),
  }))
}

export async function findEndingSoonExhibitions(limit = 10): Promise<ExhibitionSummary[]> {
  const now = new Date()
  const cutoff = new Date(now.getTime() + ENDING_SOON_DAYS * 24 * 60 * 60 * 1000)

  const exhibitions = await prisma.exhibition.findMany({
    where: {
      endDate: { gte: now, lte: cutoff },
    },
    include: {
      museum: { select: { name: true } },
    },
    orderBy: { endDate: 'asc' },
    take: limit,
  })

  return exhibitions.map((ex) => ({
    id: ex.id,
    museumId: ex.museumId,
    museumName: ex.museum.name,
    name: ex.name,
    curator: ex.curator,
    artists: ex.artists,
    coverImage: ex.coverImage,
    startDate: ex.startDate.toISOString(),
    endDate: ex.endDate.toISOString(),
    artTypes: ex.artTypes,
    description: ex.description,
    isEndingSoon: true,
  }))
}
